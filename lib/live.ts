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
import { createClient } from "./supabase/client";
import type { RealtimePostgresChangesPayload } from "@supabase/supabase-js";

type Cambio = RealtimePostgresChangesPayload<Record<string, unknown>>;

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

// ===================== Datos reales (Supabase, rol anon) =====================


type EventoRow = {
  id: number;
  tipo: "nuevo_founder" | "match" | "equipo" | "sumado";
  texto: string;
  a: string | null;
  b: string | null;
  team_id: string | null;
  simulado: boolean;
  created_at: string;
};

type Store = {
  profiles: Map<string, Profile>;
  teams: Map<string, Team>;
  members: TeamMember[];
  eventos: EventoRow[]; // lo más nuevo primero
  stats: LiveState["stats"];
};

const COLS_PERFIL = "id,nombre,rol,intereses,busca_roles,frase,es_respaldo,created_at";
const MAX_EQUIPOS = 6;
const MAX_SOLOS = 4;

function aPerfil(r: Partial<Profile>): Profile {
  return {
    emprendio: "una",
    dedicacion: "part_time",
    estilo: "depende",
    busca_tipo: "cofounder",
    intereses: [],
    busca_roles: [],
    frase: "",
    es_respaldo: false,
    created_at: "",
    ...r,
  } as Profile;
}

async function cargarTodo(): Promise<Store> {
  const sb = createClient();
  const [p, t, m, e, cp, ct, cm] = await Promise.all([
    sb.from("profiles").select(COLS_PERFIL).limit(1000),
    sb.from("teams").select("id,nombre,created_at"),
    sb.from("team_members").select("team_id,profile_id,joined_at"),
    sb.from("eventos").select("id,tipo,texto,a,b,team_id,simulado,created_at").order("id", { ascending: false }).limit(300),
    sb.from("profiles").select("id", { count: "exact", head: true }),
    sb.from("teams").select("id", { count: "exact", head: true }),
    sb.from("eventos").select("id", { count: "exact", head: true }).eq("tipo", "match"),
  ]);
  const err = p.error ?? t.error ?? m.error ?? e.error;
  if (err) throw err;
  if (!p.data?.length) throw new Error("sin perfiles");
  return {
    profiles: new Map((p.data as Partial<Profile>[]).map((r) => [r.id as string, aPerfil(r)])),
    teams: new Map((t.data as Team[]).map((r) => [r.id, r])),
    members: m.data as TeamMember[],
    eventos: e.data as EventoRow[],
    stats: {
      founders: cp.count ?? p.data.length,
      matches: cm.count ?? 0,
      equipos: ct.count ?? (t.data?.length ?? 0),
    },
  };
}

function aEvento(r: EventoRow, perfiles: Map<string, Profile>): Evento {
  const q = [r.a, r.b]
    .map((id) => (id ? perfiles.get(id) : undefined))
    .filter((x): x is Profile => !!x)
    .map((x) => ({ nombre: x.nombre, rol: x.rol }));
  const n = Number(/(\d)\s*de\s*5/.exec(r.texto)?.[1] ?? 0) || undefined;
  const base = { id: `r${r.id}`, texto: r.texto, simulado: r.simulado };
  if (r.tipo === "nuevo_founder") return { ...base, tipo: "ficha", quien: q.slice(0, 1) };
  if (r.tipo === "match") return { ...base, tipo: "match", quien: q.length === 2 ? q : undefined };
  if (r.tipo === "equipo") return { ...base, tipo: "equipo", quien: q.length === 2 ? q : undefined, nace: true, n: 2 };
  const eq = /equipo de (.+?)(?:\s·|$)/.exec(r.texto)?.[1]?.split(/\s(?:y|e)\s/);
  return { ...base, tipo: n === 5 ? "lleno" : "equipo", quien: q.slice(0, 1), equipo: eq, n };
}

/** Elige qué equipos se dibujan (máximo 6) sin mover los que ya están en pantalla. */
function elegirEquipos(st: Store, slots: (string | null)[]): (string | null)[] {
  const actividad = new Map<string, string>();
  const cuenta = new Map<string, number>();
  for (const m of st.members) {
    cuenta.set(m.team_id, (cuenta.get(m.team_id) ?? 0) + 1);
    if ((actividad.get(m.team_id) ?? "") < m.joined_at) actividad.set(m.team_id, m.joined_at);
  }
  const vivos = (id: string | null) => !!id && st.teams.has(id) && (cuenta.get(id) ?? 0) >= 2;
  const out = Array.from({ length: MAX_EQUIPOS }, (_, i) => (vivos(slots[i] ?? null) ? (slots[i] as string) : null));
  const ranking = [...actividad.keys()].filter(vivos).sort((x, y) => (actividad.get(y)! < actividad.get(x)! ? -1 : 1));
  for (const id of ranking.slice(0, MAX_EQUIPOS)) {
    if (out.includes(id)) continue;
    const libre = out.indexOf(null);
    if (libre >= 0) {
      out[libre] = id;
      continue;
    }
    // reemplaza el equipo con menos actividad reciente
    let peor = 0;
    out.forEach((x, i) => {
      if ((actividad.get(x!) ?? "") < (actividad.get(out[peor]!) ?? "")) peor = i;
    });
    if ((actividad.get(out[peor]!) ?? "") < actividad.get(id)!) out[peor] = id;
  }
  return out;
}

function derivar(st: Store, slots: (string | null)[], nuevos: LiveState["nuevos"]): LiveState {
  const ids = slots.filter((x): x is string => !!x);
  const teams = ids.map((id) => st.teams.get(id)!);
  const teamMembers = st.members
    .filter((m) => ids.includes(m.team_id))
    .sort((x, y) => (x.joined_at < y.joined_at ? -1 : 1));
  const enEquipo = new Set(st.members.map((m) => m.profile_id));
  const visibles = new Set(teamMembers.map((m) => m.profile_id));

  // Recién llegados sin equipo (sus eventos nuevo_founder más recientes)
  const solos: string[] = [];
  for (const e of st.eventos) {
    if (solos.length >= MAX_SOLOS) break;
    if (e.tipo !== "nuevo_founder" || !e.a || enEquipo.has(e.a) || solos.includes(e.a)) continue;
    const p = st.profiles.get(e.a);
    if (p && !/^(prueba|test)/i.test(p.nombre)) solos.push(e.a);
  }
  solos.forEach((id) => visibles.add(id));
  const profiles = [...visibles].map((id) => st.profiles.get(id)).filter((x): x is Profile => !!x);

  // Líneas: los matches salen de los eventos (anon no lee la tabla matches).
  const equipoDe = new Map(st.members.map((m) => [m.profile_id, m.team_id]));
  const matches: Match[] = [];
  const vistos = new Set<string>();
  let cruzados = 0;
  for (const e of st.eventos) {
    if (e.tipo !== "match" || !e.a || !e.b || !visibles.has(e.a) || !visibles.has(e.b)) continue;
    const [a, b] = e.a < e.b ? [e.a, e.b] : [e.b, e.a];
    const key = `${a}:${b}`;
    if (vistos.has(key)) continue;
    const mismo = equipoDe.get(a) && equipoDe.get(a) === equipoDe.get(b);
    if (!mismo && cruzados >= 3) continue;
    if (!mismo) cruzados++;
    vistos.add(key);
    matches.push({ id: key, profile_a: a, profile_b: b, team_id: mismo ? equipoDe.get(a)! : null, created_at: e.created_at });
  }
  // Si la historia se recortó, une a cada miembro sin línea con quien fundó el equipo.
  for (const t of ids) {
    const ms = teamMembers.filter((m) => m.team_id === t);
    for (const m of ms.slice(1)) {
      if (matches.some((x) => x.team_id === t && (x.profile_a === m.profile_id || x.profile_b === m.profile_id))) continue;
      const [a, b] = [ms[0].profile_id, m.profile_id].sort();
      matches.push({ id: `${a}:${b}`, profile_a: a, profile_b: b, team_id: t, created_at: "" });
    }
  }

  return {
    profiles,
    teams,
    teamMembers,
    matches,
    eventos: st.eventos
      .filter((e) => ![e.a, e.b].some((id) => id && /^(prueba|test)/i.test(st.profiles.get(id)?.nombre ?? "")))
      .slice(0, 6)
      .map((e) => aEvento(e, st.profiles)),
    nuevos,
    stats: st.stats,
  };
}

/** Lee Supabase y escucha Realtime. Devuelve null mientras no hay datos (o si falla). */
function useSupabaseVivo(): LiveState | null {
  const [estado, setEstado] = useState<LiveState | null>(null);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return;
    let vivo = true;
    let st: Store | null = null;
    let slots: (string | null)[] = [];
    let nuevos: LiveState["nuevos"] = { matchId: null, profileIds: [] };
    const pintar = () => {
      if (!st || !vivo) return;
      slots = elegirEquipos(st, slots);
      setEstado(derivar(st, slots, nuevos));
    };
    const recargar = async () => {
      try {
        const nuevo = await cargarTodo();
        st = nuevo;
        pintar();
      } catch {
        // sin datos: la portada sigue con el fixture
      }
    };
    void recargar();

    const sb = createClient();
    const canal = sb
      .channel("portada")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "eventos" }, async (pl: Cambio) => {
        if (!st) return;
        const r = pl.new as unknown as EventoRow;
        if (r.tipo === "nuevo_founder" && r.a && !st.profiles.has(r.a)) {
          const { data } = await sb.from("profiles").select(COLS_PERFIL).eq("id", r.a).maybeSingle();
          if (data) st.profiles.set(r.a, aPerfil(data as Partial<Profile>));
          st.stats = { ...st.stats, founders: st.stats.founders + 1 };
        }
        if (r.team_id && !st.teams.has(r.team_id)) {
          const { data } = await sb.from("teams").select("id,nombre,created_at").eq("id", r.team_id).maybeSingle();
          if (data) st.teams.set(r.team_id, data as Team);
        }
        if (r.tipo === "match") st.stats = { ...st.stats, matches: st.stats.matches + 1 };
        if (r.tipo === "equipo") st.stats = { ...st.stats, equipos: st.stats.equipos + 1 };
        st.eventos = [r, ...st.eventos].slice(0, 300);
        if (r.tipo === "match" && r.a && r.b) {
          const [a, b] = r.a < r.b ? [r.a, r.b] : [r.b, r.a];
          nuevos = { matchId: `${a}:${b}`, profileIds: [a, b] };
        } else if (r.a) nuevos = { matchId: null, profileIds: [r.a] };
        pintar();
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "team_members" }, (pl: Cambio) => {
        if (!st) return;
        if (pl.eventType === "INSERT") {
          const m = pl.new as unknown as TeamMember;
          if (!st.members.some((x) => x.team_id === m.team_id && x.profile_id === m.profile_id)) st.members.push(m);
        } else if (pl.eventType === "DELETE") {
          const o = pl.old as unknown as Partial<TeamMember>;
          st.members = st.members.filter((x) => !(x.team_id === o.team_id && x.profile_id === o.profile_id));
        }
        pintar();
      })
      .subscribe();

    // Red de seguridad: recarga completa cada 30 s (corrige eventos perdidos y conteos).
    const id = setInterval(recargar, 30_000);
    return () => {
      vivo = false;
      clearInterval(id);
      void sb.removeChannel(canal);
    };
  }, []);

  return estado;
}

const LiveCtx = createContext<LiveState | null>(null);

/** Una sola fuente de verdad para toda la portada (hero, contadores, ticker). */
export function LiveFoundersProvider({ children }: { children: ReactNode }) {
  const real = useSupabaseVivo();
  const sim = useSimulacion(real === null);
  return createElement(LiveCtx.Provider, { value: real ?? sim }, children);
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
