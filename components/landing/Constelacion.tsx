"use client";

import { AnimatePresence, motion } from "motion/react";
import { Handshake, UserPlus, Users } from "lucide-react";
import { useLiveFounders, type LiveState } from "@/lib/live";
import { textoEvento, useI18n } from "@/lib/i18n";
import { ROL_LABEL, type Rol } from "@/lib/fixture";
import { Nudo } from "@/components/brand/Logo";

// Posiciones en un lienzo de 400×300 (en Supabase, cada perfil toma un lugar por orden de llegada).
const LUGARES: Record<string, [number, number]> = {
  f01: [122, 96], f02: [172, 66], f05: [154, 144], f03: [92, 160],
  f04: [304, 70], f07: [352, 112], f17: [292, 138],
  f08: [214, 214], f09: [262, 252], f10: [196, 266],
  f06: [56, 222], f12: [110, 252], f20: [46, 276],
  f11: [42, 56], f15: [50, 122],
  f13: [338, 204], f14: [282, 190], f19: [366, 262],
  f16: [236, 36], f18: [226, 112],
};

const ROL_ESTILO: Record<Rol, string> = {
  tecnico: "bg-azul text-white",
  comercial: "bg-tinta text-white",
  producto: "bg-azul-200 text-azul-800",
  diseno: "bg-white text-azul ring-2 ring-inset ring-azul",
};

const W = 400;
const H = 300;

// Datos reales: cada equipo ocupa un ancla y sus miembros se reparten en círculo.
const ANCLAS: [number, number][] = [
  [78, 82], [200, 74], [322, 82], [78, 214], [200, 222], [322, 214],
];
const SUELTOS: [number, number][] = [[139, 148], [261, 148], [26, 148], [374, 148]];

function ubicar(s: LiveState): Map<string, [number, number]> {
  const m = new Map<string, [number, number]>();
  if (s.profiles.every((p) => LUGARES[p.id])) {
    s.profiles.forEach((p) => m.set(p.id, LUGARES[p.id]));
    return m;
  }
  s.teams.forEach((t, i) => {
    const [ax, ay] = ANCLAS[i % ANCLAS.length];
    const ids = s.teamMembers.filter((x) => x.team_id === t.id).map((x) => x.profile_id);
    const r = ids.length <= 2 ? 26 : 32;
    ids.forEach((id, k) => {
      const ang = (-90 + (k * 360) / ids.length + (ids.length === 2 ? 90 : 0)) * (Math.PI / 180);
      m.set(id, [ax + r * Math.cos(ang), ay + r * Math.sin(ang)]);
    });
  });
  let k = 0;
  s.profiles.forEach((p) => {
    if (!m.has(p.id)) m.set(p.id, SUELTOS[k++ % SUELTOS.length]);
  });
  return m;
}

export function Leyenda({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-gris-600 ${className ?? ""}`}>
      {(Object.keys(ROL_LABEL) as Rol[]).map((r) => (
        <li key={r} className="flex items-center gap-1.5">
          <span className={`size-2.5 rounded-full ${ROL_ESTILO[r]}`} />
          {t.rol[r]}
        </li>
      ))}
    </ul>
  );
}

export function Constelacion() {
  const s = useLiveFounders();
  const { t } = useI18n();
  const lugares = ubicar(s);
  const pos = (id: string): [number, number] => lugares.get(id) ?? [W / 2, H / 2];

  const equipos = s.teams.map((t) => {
    const ids = s.teamMembers.filter((m) => m.team_id === t.id).map((m) => m.profile_id);
    const pts = ids.map(pos);
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
    const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    const r = Math.max(...pts.map((p) => Math.hypot(p[0] - cx, p[1] - cy))) + 24;
    return { id: t.id, n: ids.length, cx, cy, r };
  });

  return (
    <div className="relative overflow-hidden rounded-[26px] bg-white shadow-float ring-1 ring-black/5">
      {/* barra */}
      <div className="flex items-center justify-between gap-3 border-b border-gris-200 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-tinta">
          <span className="relative flex size-2.5">
            <span className="latido absolute inset-0 rounded-full bg-azul" />
          </span>
          {t.vivo.enVivo}
          <span className="hidden font-normal text-gris-600 sm:inline">{t.vivo.sub}</span>
        </div>
        <dl className="flex items-center gap-2.5 font-mono text-[12px] text-gris-600 sm:gap-4">
          <Cifra n={s.stats.founders} label={t.vivo.founders} />
          <Cifra n={s.stats.matches} label={t.vivo.matches} />
          <Cifra n={s.stats.equipos} label={t.vivo.equipos} />
        </dl>
      </div>

      {/* lienzo */}
      <div className="puntos-azules relative aspect-[4/3] w-full bg-azul-50/60">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
          {equipos.map((e) => (
            <motion.circle
              key={e.id}
              initial={false}
              animate={{ cx: e.cx, cy: e.cy, r: e.r }}
              transition={{ type: "spring", stiffness: 90, damping: 16 }}
              fill="rgb(47 107 255 / 0.07)"
              stroke="rgb(47 107 255 / 0.28)"
              strokeWidth={1}
              strokeDasharray="3 4"
            />
          ))}
          {s.matches.map((m) => {
            const [x1, y1] = pos(m.profile_a);
            const [x2, y2] = pos(m.profile_b);
            const nuevo = m.id === s.nuevos.matchId;
            return (
              <motion.line
                key={m.id}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={m.team_id ? "#2f6bff" : "#8d9ab3"}
                strokeWidth={m.team_id ? 2.6 : 1.8}
                strokeDasharray={m.team_id ? undefined : "4 5"}
                strokeLinecap="round"
                initial={nuevo ? { pathLength: 0, opacity: 0.4 } : false}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
              />
            );
          })}
        </svg>

        {/* etiqueta de cada equipo */}
        {equipos.map((e) => (
          <motion.span
            key={e.id}
            initial={false}
            animate={{ left: `${(e.cx / W) * 100}%`, top: `${((e.cy - e.r) / H) * 100}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-azul shadow-sm ring-1 ring-azul/20 sm:text-[11px]"
          >
            {e.n === 5 ? t.vivo.completo : `${e.n}/5`}
          </motion.span>
        ))}

        {/* founders */}
        {s.profiles.map((p) => {
          const [x, y] = pos(p.id);
          const nuevo = s.nuevos.profileIds.includes(p.id);
          return (
            <motion.div
              key={p.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              initial={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, opacity: 0, scale: 0.6 }}
              animate={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            >
              <div className="relative flex flex-col items-center">
                {nuevo && (
                  <motion.span
                    key={s.nuevos.matchId ?? p.id}
                    initial={{ scale: 1, opacity: 0.55 }}
                    animate={{ scale: 2.4, opacity: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="absolute top-0 size-8 rounded-full bg-azul sm:size-10"
                  />
                )}
                <motion.span
                  initial={false}
                  animate={nuevo ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className={`relative grid size-8 place-items-center rounded-full font-display text-[13px] font-extrabold shadow-[0_4px_10px_-2px_rgb(20_47_128/0.35)] ring-[3px] ring-white sm:size-10 sm:text-[15px] ${ROL_ESTILO[p.rol]}`}
                  title={`${p.nombre} · ${t.rol[p.rol]}`}
                >
                  {p.nombre[0]}
                </motion.span>
                <span className="mt-1 hidden rounded bg-white/80 px-1 text-[10.5px] font-medium leading-tight text-gris-700 sm:block">
                  {p.nombre}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
      <Leyenda className="border-t border-gris-200 px-4 py-2.5 sm:px-5" />

      {/* actividad */}
      <div className="border-t border-gris-200 px-4 py-3 sm:px-5">
        <ul className="relative h-[88px] overflow-hidden sm:h-[96px]">
          <AnimatePresence initial={false}>
            {s.eventos.slice(0, 3).map((e, i) => (
              <motion.li
                key={e.id}
                layout
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: i === 0 ? 1 : i === 1 ? 0.7 : 0.45, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="flex h-[29px] items-center gap-2.5 text-[12.5px] text-tinta sm:h-8 sm:text-[13.5px]"
              >
                <Icono tipo={e.tipo} />
                <span className="truncate">{textoEvento(e, t)}</span>
                {e.simulado && (
                  <span className="shrink-0 rounded bg-gris-100 px-1.5 py-px font-mono text-[10px] text-gris-600">
                    {t.vivo.simulado}
                  </span>
                )}
                {i === 0 && <span className="ml-auto shrink-0 font-mono text-[11px] text-azul">{t.vivo.ahora}</span>}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

function Cifra({ n, label }: { n: number; label: string }) {
  return (
    <div className="flex items-baseline gap-1">
      <dd className="font-semibold text-tinta tabular-nums">{n}</dd>
      <dt className="text-[11px] sm:text-[12px]">{label}</dt>
    </div>
  );
}

function Icono({ tipo }: { tipo: string }) {
  const base = "grid size-6 shrink-0 place-items-center rounded-full";
  if (tipo === "match")
    return (
      <span className={`${base} bg-azul`}>
        <Nudo size={16} />
      </span>
    );
  if (tipo === "ficha")
    return (
      <span className={`${base} bg-azul-100 text-azul`}>
        <UserPlus className="size-3.5" strokeWidth={2.4} />
      </span>
    );
  if (tipo === "lleno")
    return (
      <span className={`${base} bg-tinta text-white`}>
        <Handshake className="size-3.5" strokeWidth={2.4} />
      </span>
    );
  return (
    <span className={`${base} bg-tinta text-white`}>
      <Users className="size-3.5" strokeWidth={2.4} />
    </span>
  );
}
