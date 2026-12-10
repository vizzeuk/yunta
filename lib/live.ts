"use client";

// Estado vivo de la portada. Hoy: simulación sobre el fixture (mismas reglas que
// el trigger on_swipe de la base). Mañana (T5): se reemplaza el interior por
// lecturas públicas + Supabase Realtime, sin tocar los componentes.

import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from "react";
import {
  ROL_LABEL,
  eventosIniciales,
  guion,
  llegadas,
  matches as matchesIniciales,
  profiles as todos,
  teamMembers as miembrosIniciales,
  teams as equiposIniciales,
  type Evento,
  type Match,
  type Profile,
  type Team,
  type TeamMember,
} from "./fixture";

export type LiveState = {
  profiles: Profile[];
  matches: Match[];
  teams: Team[];
  teamMembers: TeamMember[];
  eventos: Evento[];
  /** Ids de lo recién ocurrido, para animarlo. */
  nuevos: { matchId: string | null; profileIds: string[] };
  stats: { founders: number; matches: number; equipos: number };
};

const MAX_EQUIPO = 5;
const PASO_MS = 2200;

function inicial(): LiveState {
  const profiles = todos.filter((p) => !llegadas.includes(p.id));
  return conStats({
    profiles,
    matches: matchesIniciales,
    teams: equiposIniciales,
    teamMembers: miembrosIniciales,
    eventos: eventosIniciales,
    nuevos: { matchId: null, profileIds: [] },
    stats: { founders: 0, matches: 0, equipos: 0 },
  });
}

function conStats(s: LiveState): LiveState {
  return {
    ...s,
    stats: { founders: s.profiles.length, matches: s.matches.length, equipos: s.teams.length },
  };
}

const quien = (p: Profile) => `${p.nombre} (${ROL_LABEL[p.rol]})`;

/** Aplica un paso del guion con las reglas de la base (match → equipo, máximo 5). */
function paso(s: LiveState, i: number): LiveState {
  const g = guion[i % guion.length];
  const n = Date.now();
  if (g.tipo === "llega") {
    const p = todos.find((x) => x.id === g.id);
    if (!p || s.profiles.some((x) => x.id === p.id)) return s;
    return conStats({
      ...s,
      profiles: [...s.profiles, p],
      eventos: [
        {
          id: `e${n}`,
          tipo: "ficha" as const,
          texto: `${p.nombre} creó su ficha de founder · busca equipo`,
          quien: [{ nombre: p.nombre, rol: p.rol }],
        },
        ...s.eventos,
      ].slice(0, 6),
      nuevos: { matchId: null, profileIds: [p.id] },
    });
  }

  const [a, b] = g.a < g.b ? [g.a, g.b] : [g.b, g.a];
  if (s.matches.some((m) => m.profile_a === a && m.profile_b === b)) return s;
  const pa = s.profiles.find((x) => x.id === a);
  const pb = s.profiles.find((x) => x.id === b);
  if (!pa || !pb) return s;

  const teamOf = (id: string) => s.teamMembers.find((m) => m.profile_id === id)?.team_id ?? null;
  const ta = teamOf(a);
  const tb = teamOf(b);
  let teams = s.teams;
  let teamMembers = s.teamMembers;
  let teamId: string | null = null;
  const eventos: Evento[] = [
    {
      id: `e${n}m`,
      tipo: "match",
      texto: `${quien(pa)} y ${quien(pb)} hicieron match · se liberó el contacto`,
      quien: [
        { nombre: pa.nombre, rol: pa.rol },
        { nombre: pb.nombre, rol: pb.rol },
      ],
    },
  ];

  if (!ta && !tb) {
    teamId = `t${n}`;
    teams = [...teams, { id: teamId, nombre: `Equipo de ${pa.nombre} y ${pb.nombre}`, created_at: "" }];
    teamMembers = [
      ...teamMembers,
      { team_id: teamId, profile_id: a, joined_at: "" },
      { team_id: teamId, profile_id: b, joined_at: "" },
    ];
    eventos.unshift({
      id: `e${n}t`,
      tipo: "equipo",
      texto: `Nació el equipo de ${pa.nombre} y ${pb.nombre} · 2 de 5`,
      quien: [
        { nombre: pa.nombre, rol: pa.rol },
        { nombre: pb.nombre, rol: pb.rol },
      ],
      n: 2,
      nace: true,
    });
  } else if (!ta || !tb) {
    const t = (ta ?? tb) as string;
    const quienSeSuma = ta ? pb : pa;
    const total = teamMembers.filter((m) => m.team_id === t).length;
    const equipo = teams.find((x) => x.id === t);
    if (total < MAX_EQUIPO) {
      teamId = t;
      teamMembers = [...teamMembers, { team_id: t, profile_id: quienSeSuma.id, joined_at: "" }];
      eventos.unshift({
        id: `e${n}t`,
        tipo: total + 1 === MAX_EQUIPO ? "lleno" : "equipo",
        texto: `${quienSeSuma.nombre} se sumó al ${equipo?.nombre.replace("Equipo", "equipo") ?? "equipo"} · ${total + 1} de 5`,
        quien: [{ nombre: quienSeSuma.nombre, rol: quienSeSuma.rol }],
        equipo: equipo ? equipo.nombre.replace(/^Equipo de /, "").split(" y ") : undefined,
        n: total + 1,
      });
    }
  }

  const match: Match = { id: `m${n}`, profile_a: a, profile_b: b, team_id: teamId, created_at: "" };
  return conStats({
    ...s,
    matches: [...s.matches, match],
    teams,
    teamMembers,
    eventos: [...eventos, ...s.eventos].slice(0, 6),
    nuevos: { matchId: match.id, profileIds: [a, b] },
  });
}

function useSimulacion(activa: boolean): LiveState {
  const [estado, setEstado] = useState<LiveState>(inicial);

  useEffect(() => {
    if (!activa) return;
    let i = 0;
    const id = setInterval(() => {
      if (i >= guion.length) {
        i = 0;
        setEstado(inicial());
        return;
      }
      const k = i++;
      setEstado((s) => paso(s, k));
    }, PASO_MS);
    return () => clearInterval(id);
  }, [activa]);

  return estado;
}

const LiveCtx = createContext<LiveState | null>(null);

/** Una sola fuente de verdad para toda la portada (hero, contadores, ticker). */
export function LiveFoundersProvider({ children }: { children: ReactNode }) {
  const estado = useSimulacion(true);
  return createElement(LiveCtx.Provider, { value: estado }, children);
}

/**
 * Founders, matches y equipos en vivo. El primer render (servidor) ya trae
 * líneas y equipos, para que una captura estática se entienda.
 */
export function useLiveFounders(): LiveState {
  const ctx = useContext(LiveCtx);
  const local = useSimulacion(ctx === null);
  return ctx ?? local;
}
