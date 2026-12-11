"use client";

// Piezas comunes de las opciones del hero: convierten los eventos reales (Supabase + Realtime,
// o el fixture si no hay base) en historias de una dupla, y las reproducen una a la vez.

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useLiveFounders, type LiveState } from "@/lib/live";
import { useI18n } from "@/lib/i18n";
import type { Rol } from "@/lib/fixture";

export const ROLES: Rol[] = ["tecnico", "comercial", "producto", "diseno"];

export const ROL_ESTILO: Record<Rol, string> = {
  tecnico: "bg-azul text-white",
  comercial: "bg-tinta text-white",
  producto: "bg-azul-200 text-azul-800",
  diseno: "bg-white text-azul ring-2 ring-inset ring-azul",
};

export type Persona = { nombre: string; rol: Rol | null };

/** Un match contado como historia: quiénes, si cambió un equipo y cómo quedó. */
export type Historia = {
  id: string;
  a: Persona;
  /** Si alguien se sumó a un equipo, es b. */
  b: Persona;
  /** Integrantes del equipo después del match; null si no cambió ningún equipo. */
  n: number | null;
  nace: boolean;
  /** Integrantes en orden de llegada (largo n); null = integrante que no está en pantalla. */
  miembros: (Persona | null)[];
  /** Primer nombre de quienes fundaron el equipo. */
  fundadores: [string, string] | null;
  simulado: boolean;
};

export type EquipoVivo = { id: string; miembros: Persona[]; simulado: boolean };

const primer = (n: string) => n.trim().split(/\s+/)[0] ?? n;

/** El fixture (sin base) usa ids f01…f20: todo lo que muestra es simulado. */
export function esFixture(s: LiveState) {
  return s.profiles.some((p) => /^f\d\d$/.test(p.id));
}

function perfilesPorEquipo(s: LiveState) {
  const perfil = new Map(s.profiles.map((p) => [p.id, p]));
  return s.teams.map((t) => {
    const ps = s.teamMembers
      .filter((m) => m.team_id === t.id)
      .map((m) => perfil.get(m.profile_id))
      .filter((p): p is NonNullable<typeof p> => !!p);
    return { id: t.id, ps };
  });
}

function rolDe(s: LiveState, nombre: string): Rol | null {
  return s.profiles.find((p) => primer(p.nombre) === nombre)?.rol ?? null;
}

export function historiasDe(s: LiveState): Historia[] {
  const fixture = esFixture(s);
  const equipos = perfilesPorEquipo(s);
  const out: Historia[] = [];
  s.eventos.forEach((e, i) => {
    if (e.tipo !== "match" || e.quien?.length !== 2) return;
    let a: Persona = { nombre: primer(e.quien[0].nombre), rol: e.quien[0].rol };
    let b: Persona = { nombre: primer(e.quien[1].nombre), rol: e.quien[1].rol };
    // El evento de equipo llega justo después del match (en la lista va antes: lo más nuevo primero).
    const t = s.eventos[i - 1];
    const ligado =
      !!t && (t.tipo === "equipo" || t.tipo === "lleno") && !!t.quien?.some((q) => [a.nombre, b.nombre].includes(primer(q.nombre)));
    let n: number | null = null;
    let nace = false;
    let fundadores: [string, string] | null = null;
    if (ligado) {
      nace = !!t.nace;
      n = t.n ?? (nace ? 2 : null);
      if (!nace && primer(t.quien?.[0]?.nombre ?? "") === a.nombre) [a, b] = [b, a];
      if (nace) fundadores = [a.nombre, b.nombre];
      else if (t.equipo?.length === 2) fundadores = [primer(t.equipo[0]), primer(t.equipo[1])];
    }

    // Equipo en pantalla que tiene a los dos (da roles y orden de llegada).
    const comun = equipos.find((q) => {
      const ns = q.ps.map((p) => primer(p.nombre));
      return ns.includes(a.nombre) && ns.includes(b.nombre);
    });
    let miembros: (Persona | null)[] = [];
    if (comun && (n === null ? !ligado && fixture : comun.ps.length >= n)) {
      const lista = comun.ps.map((p) => ({ nombre: primer(p.nombre), rol: p.rol }));
      const corte = n ?? lista.length;
      const visibles = lista.slice(0, corte);
      if (visibles.some((p) => p.nombre === a.nombre) && visibles.some((p) => p.nombre === b.nombre)) {
        miembros = visibles;
        n = corte;
        // quien llegó último de los dos es quien se suma
        const ia = visibles.findIndex((p) => p.nombre === a.nombre);
        const ib = visibles.findIndex((p) => p.nombre === b.nombre);
        if (ia > ib) [a, b] = [b, a];
        if (!fundadores && visibles.length >= 2) fundadores = [visibles[0].nombre, visibles[1].nombre];
        nace = nace || corte === 2;
      }
    }
    if (n !== null && miembros.length === 0) {
      const conocidos: Persona[] = [];
      const agregar = (p: Persona) => {
        if (!conocidos.some((x) => x.nombre === p.nombre)) conocidos.push(p);
      };
      (fundadores ?? []).forEach((nom) => agregar({ nombre: nom, rol: nom === a.nombre ? a.rol : rolDe(s, nom) }));
      agregar(a);
      const sinB = conocidos.filter((p) => p.nombre !== b.nombre).slice(0, n - 1);
      miembros = [...sinB, ...Array<null>(Math.max(0, n - 1 - sinB.length)).fill(null), b];
    }
    out.push({ id: e.id, a, b, n, nace, miembros, fundadores, simulado: fixture || !!e.simulado || !!(ligado && t.simulado) });
  });
  return out;
}

/** Equipos en pantalla, el que creció más recientemente primero. */
export function equiposDe(s: LiveState): EquipoVivo[] {
  const fixture = esFixture(s);
  const reciente = new Map<string, number>();
  s.teamMembers.forEach((m, i) => reciente.set(m.team_id, i));
  return perfilesPorEquipo(s)
    .filter((e) => e.ps.length >= 2)
    .sort((x, y) => (reciente.get(y.id) ?? 0) - (reciente.get(x.id) ?? 0))
    .map((e) => ({
      id: e.id,
      miembros: e.ps.map((p) => ({ nombre: primer(p.nombre), rol: p.rol })),
      simulado: fixture || e.ps.every((p) => p.es_respaldo),
    }));
}

/** Roles que faltan en un equipo, en orden fijo. */
export function rolesFaltantes(miembros: (Persona | null)[]): Rol[] {
  const hay = new Set(miembros.map((m) => m?.rol).filter(Boolean));
  return ROLES.filter((r) => !hay.has(r));
}

/** "Producto y Diseño" / "Product & Design". */
export function useLista() {
  const { t } = useI18n();
  return (roles: Rol[]) => {
    const ns = roles.map((r) => t.rol[r]);
    if (ns.length <= 1) return ns.join("");
    return `${ns.slice(0, -1).join(", ")}${t.evento.y}${ns[ns.length - 1]}`;
  };
}

/** Historias acumuladas (la portada guarda solo 6 eventos). Se reinicia si cambia la fuente. */
export function useHistorial(max = 8): { historias: Historia[]; fuente: "fixture" | "base"; s: LiveState } {
  const s = useLiveFounders();
  const fuente = esFixture(s) ? "fixture" : "base";
  const [estado, setEstado] = useState(() => ({ s, fuente, lista: historiasDe(s).slice(0, max) }));
  // Ajuste durante el render (patrón de React para derivar de props que cambian), sin efecto.
  if (estado.s !== s) {
    const nuevas = historiasDe(s);
    const ids = new Set(nuevas.map((h) => h.id));
    const lista =
      estado.fuente !== fuente ? nuevas : [...nuevas, ...estado.lista.filter((h) => !ids.has(h.id))];
    setEstado({ s, fuente, lista: lista.slice(0, max) });
  }
  return { historias: estado.lista, fuente, s };
}

type OpcionesReproductor<T> = {
  /** Cuántas fases tiene la historia (la última es el estado completo). */
  fases: number | ((x: T) => number);
  msFase: number;
  msPausa: number;
  /** Si hay alguna que cumpla, solo se muestran esas. */
  preferir?: (x: T) => boolean;
};

function elegir<T extends { id: string }>(items: T[], actual: string | null, vistos: Set<string>, preferir?: (x: T) => boolean) {
  const pool = preferir && items.some(preferir) ? items.filter(preferir) : items;
  if (!pool.length) return null;
  const nueva = pool.find((x) => !vistos.has(x.id) && x.id !== actual);
  if (nueva) return nueva;
  const i = pool.findIndex((x) => x.id === actual);
  return pool[(i + 1) % pool.length];
}

/**
 * Reproduce una historia a la vez, por fases. Parte en el estado completo (una captura
 * estática se entiende), después pasa a la siguiente: primero las nuevas, luego en ciclo.
 * Con `prefers-reduced-motion` muestra siempre el estado completo y cambia más lento.
 */
export function useReproductor<T extends { id: string }>(items: T[], o: OpcionesReproductor<T>) {
  const reducido = !!useReducedMotion();
  const finalDe = (x: T) => (typeof o.fases === "number" ? o.fases : o.fases(x)) - 1;
  const [estado, setEstado] = useState(() => {
    const sel = elegir(items, null, new Set(), o.preferir);
    return { sel, fase: sel ? finalDe(sel) : 0, vuelta: 0 };
  });
  const itemsRef = useRef(items);
  const vistos = useRef(new Set<string>());
  const opts = useRef(o);
  useEffect(() => {
    itemsRef.current = items;
    opts.current = o;
  });

  useEffect(() => {
    const { sel, fase } = estado;
    const { msFase, msPausa, preferir } = opts.current;
    const fin = sel ? finalDe(sel) : 0;
    const enPausa = !sel || reducido || fase >= fin;
    const t = setTimeout(
      () => {
        if (!enPausa) {
          setEstado((e) => ({ ...e, fase: e.fase + 1 }));
          return;
        }
        if (sel) vistos.current.add(sel.id);
        const sig = elegir(itemsRef.current, sel?.id ?? null, vistos.current, preferir);
        if (!sig) return;
        setEstado((e) => ({ sel: sig, fase: reducido ? finalDe(sig) : 0, vuelta: e.vuelta + 1 }));
      },
      !sel ? 600 : enPausa ? msPausa * (reducido ? 1.6 : 1) : msFase,
    );
    return () => clearTimeout(t);
    // finalDe es estable en la práctica (depende de o.fases)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estado, reducido]);

  const vivo = estado.sel ? (items.find((x) => x.id === estado.sel!.id) ?? estado.sel) : null;
  const fin = vivo ? finalDe(vivo) : 0;
  return {
    item: vivo,
    fase: reducido ? fin : Math.min(estado.fase, fin),
    clave: `${estado.sel?.id ?? "nada"}:${estado.vuelta}`,
    reducido,
  };
}

export function Avatar({
  p,
  size = 48,
  borde,
  className,
}: {
  p: Persona | null;
  size?: number;
  /** Color del contorno (separa avatares superpuestos o sobre azul). */
  borde?: string;
  className?: string;
}) {
  const estilo = p?.rol ? ROL_ESTILO[p.rol] : "bg-azul-100 text-azul-700";
  return (
    <span
      className={`relative grid shrink-0 place-items-center rounded-full font-display font-black leading-none ${estilo} ${className ?? ""}`}
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * 0.42),
        outline: borde ? `${Math.max(2, Math.round(size / 18))}px solid ${borde}` : undefined,
      }}
      title={p?.nombre}
    >
      {p ? p.nombre[0] : ""}
    </span>
  );
}

export function Simulado({ claro = false, className }: { claro?: boolean; className?: string }) {
  const { t } = useI18n();
  return (
    <span
      className={`shrink-0 rounded px-1.5 py-px font-mono text-[10px] ${
        claro ? "bg-white/15 text-white/80" : "bg-gris-100 text-gris-600"
      } ${className ?? ""}`}
    >
      {t.vivo.simulado}
    </span>
  );
}

/** "En vivo · 63 founders · 1.163 matches · 17 equipos". */
export function EnVivo({ claro = false, className }: { claro?: boolean; className?: string }) {
  const s = useLiveFounders();
  const { t, lang } = useI18n();
  const f = new Intl.NumberFormat(lang === "es" ? "es-CL" : "en-US");
  return (
    <div className={`flex min-w-0 items-center gap-3 ${className ?? ""}`}>
      <span className={`flex shrink-0 items-center gap-2 text-[13px] font-semibold ${claro ? "text-white" : "text-tinta"}`}>
        <span className={`latido size-2 rounded-full ${claro ? "bg-white" : "bg-azul"}`} />
        {t.vivo.enVivo}
      </span>
      <span className={`truncate font-mono text-[12px] ${claro ? "text-white/75" : "text-gris-600"}`}>
        {f.format(s.stats.founders)} {t.vivo.founders}
        <span className="hidden sm:inline">
          {" "}· {f.format(s.stats.matches)} {t.vivo.matches}
        </span>{" "}
        <span className="hidden min-[420px]:inline">· {f.format(s.stats.equipos)} {t.vivo.equipos}</span>
      </span>
    </div>
  );
}

/** Número estable a partir de un id (para variar posiciones sin azar). */
export function hash(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h);
}
