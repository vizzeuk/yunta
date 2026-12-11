"use client";

// Opción D · Radar. Un founder real al centro, candidatos alrededor; el radar encuentra a uno,
// se unen con una línea, hay match, se libera el contacto y abajo crece su equipo.

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { LockOpen } from "lucide-react";
import { Nudo } from "@/components/brand/Logo";
import type { LiveState } from "@/lib/live";
import type { Rol } from "@/lib/fixture";
import { useI18n } from "@/lib/i18n";
import {
  Avatar,
  EnVivo,
  Simulado,
  hash,
  rolesFaltantes,
  useHistorial,
  useLista,
  useReproductor,
  type Historia,
  type Persona,
} from "./comun";

// Lugares de los candidatos (en % del radar), lejos de la ficha del centro.
const LUGARES: [number, number][] = [
  [30, 21],
  [77, 17],
  [86, 50],
  [12, 47],
  [70, 82],
  [27, 80],
];

const SUAVE = [0.2, 0.7, 0.2, 1] as const;

export function OpcionD() {
  const { historias, fuente, s } = useHistorial();
  return (
    <MotionConfig reducedMotion="user">
      <Radar key={fuente} historias={historias} s={s} />
    </MotionConfig>
  );
}

function Radar({ historias, s }: { historias: Historia[]; s: LiveState }) {
  const { t } = useI18n();
  const lista = useLista();
  // 0 busca · 1 lo encuentra · 2 match y contacto · 3 equipo
  const { item: h, fase, clave } = useReproductor(historias, {
    fases: 4,
    msFase: 1000,
    msPausa: 3200,
    preferir: (x) => x.n !== null,
  });

  if (!h) {
    return <div className="grid aspect-square place-items-center text-white/80">{t.historia.buscando}…</div>;
  }

  const semilla = hash(h.id);
  // quien hace match va arriba o abajo, nunca pegado a un borde (su etiqueta no se corta en mobile)
  const lugarB = [0, 1, 4, 5][semilla % 4];
  const otros: Persona[] = s.profiles
    .filter((p) => ![h.a.nombre, h.b.nombre].includes(p.nombre.split(" ")[0]))
    .sort((x, y) => (hash(x.id + h.id) % 97) - (hash(y.id + h.id) % 97))
    .slice(0, LUGARES.length - 1)
    .map((p) => ({ nombre: p.nombre.split(" ")[0], rol: p.rol }));
  const perfilA = s.profiles.find((p) => p.nombre.split(" ")[0] === h.a.nombre);
  const busca = perfilA?.busca_roles?.length ? perfilA.busca_roles : h.b.rol ? [h.b.rol] : [];
  const [bx, by] = LUGARES[lugarB];

  return (
    <div className="relative">
      <div className="mb-3 flex items-center gap-3 px-1">
        <EnVivo claro />
        {h.simulado && <Simulado claro />}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={clave}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
        >
          <div className="relative mx-auto aspect-square w-full max-w-[500px]">
            {/* anillos y barrido */}
            <div aria-hidden className="absolute inset-0">
              <div className="absolute inset-[2%] rounded-full border border-white/20" />
              <div className="absolute inset-[18%] rounded-full border border-white/20" />
              <div className="absolute inset-[34%] rounded-full border border-white/25" />
              <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.2),transparent)]" />
              <motion.div
                className="absolute inset-[2%] rounded-full motion-reduce:hidden"
                style={{ background: "conic-gradient(from 0deg, rgb(255 255 255 / 0) 0deg, rgb(255 255 255 / 0) 290deg, rgb(255 255 255 / 0.3) 360deg)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 5, ease: "linear", repeat: Infinity }}
              />
            </div>

            {/* la línea hacia quien encontró */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
              <motion.line
                x1={50}
                y1={50}
                x2={bx}
                y2={by}
                stroke="#fff"
                strokeWidth={fase >= 2 ? 0.9 : 0.6}
                strokeDasharray={fase >= 2 ? undefined : "1.6 1.6"}
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: fase >= 1 ? 1 : 0, opacity: fase >= 1 ? 1 : 0 }}
                transition={{ duration: 0.7, ease: SUAVE }}
              />
            </svg>

            {/* candidatos */}
            {LUGARES.map(([x, y], i) => {
              const esB = i === lugarB;
              const p = esB ? h.b : otros[i > lugarB ? i - 1 : i];
              if (!p) return null;
              return (
                <div
                  key={i}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 ${esB ? "z-30" : ""}`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  <motion.div
                    className="relative flex flex-col items-center"
                    initial={false}
                    animate={{ scale: esB && fase >= 1 ? 1.22 : 1, opacity: !esB && fase >= 1 ? 0.45 : 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    {esB && fase >= 2 && (
                      <motion.span
                        className="absolute -top-9 flex items-center gap-1 whitespace-nowrap rounded-full bg-white py-1 pl-1 pr-2.5 font-display text-[13px] font-black text-azul shadow-[0_8px_20px_-6px_rgb(11_15_26/0.4)] sm:-top-10 sm:text-[14px]"
                        initial={{ y: 8, opacity: 0, scale: 0.8 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 18 }}
                      >
                        <span className="grid size-5 place-items-center rounded-full bg-azul">
                          <Nudo size={15} />
                        </span>
                        {t.historia.match}
                      </motion.span>
                    )}
                    <Avatar p={p} size={40} borde="#ffffff" className="sm:hidden" />
                    <Avatar p={p} size={50} borde="#ffffff" className="hidden sm:grid" />
                    {esB && fase >= 1 && (
                      <motion.span
                        className="mt-1.5 whitespace-nowrap rounded-md bg-tinta/80 px-1.5 py-0.5 text-[11px] font-semibold text-white sm:text-[12px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        {p.nombre}
                        {p.rol ? ` · ${t.rol[p.rol]}` : ""}
                      </motion.span>
                    )}
                  </motion.div>
                </div>
              );
            })}

            {/* el founder del centro */}
            <div className="absolute left-1/2 top-1/2 z-20 w-[46%] -translate-x-1/2 -translate-y-1/2 sm:w-[42%]">
              <div className="rounded-[22px] bg-white p-3 text-center text-tinta shadow-float sm:p-4">
                <Avatar p={h.a} size={44} className="mx-auto sm:hidden" />
                <Avatar p={h.a} size={56} className="mx-auto hidden sm:grid" />
                <p className="mt-2 truncate font-display text-[17px] font-black tracking-tight sm:text-[21px]">{h.a.nombre}</p>
                {h.a.rol && <p className="text-[12.5px] text-gris-600 sm:text-[13.5px]">{t.rol[h.a.rol]}</p>}
                {busca.length > 0 && (
                  <div className="hidden sm:block">
                    <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-gris-600">{t.historia.busca(lista(busca))}</p>
                  </div>
                )}
                <div className="mt-2 flex h-6 items-center justify-center">
                  <AnimatePresence mode="wait" initial={false}>
                    {fase >= 2 ? (
                      <motion.span
                        key="libre"
                        className="flex items-center gap-1 rounded-full bg-azul-50 px-2 py-0.5 text-[11px] font-semibold text-azul-700 sm:text-[12px]"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <LockOpen className="size-3" strokeWidth={2.6} />
                        {t.historia.contacto}
                      </motion.span>
                    ) : (
                      <motion.span key="busca" className="text-[11px] text-gris-400 sm:text-[12px]" exit={{ opacity: 0 }}>
                        {t.historia.buscando}…
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <Bandeja h={h} fase={fase} lista={lista} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Bandeja({ h, fase, lista }: { h: Historia; fase: number; lista: (r: Rol[]) => string }) {
  const { t } = useI18n();
  const listo = fase >= 3;
  if (h.n === null) {
    return (
      <div className="mx-auto -mt-3 flex h-[64px] max-w-[500px] items-center justify-center rounded-[20px] bg-white/95 px-4 text-[14px] text-gris-600 shadow-float">
        {t.historia.yaTenian}
      </div>
    );
  }
  const ahora = listo ? h.miembros : h.nace ? [] : h.miembros.slice(0, -1);
  const n = ahora.length;
  const falta = rolesFaltantes(ahora);
  const nombre = h.fundadores ? t.historia.equipoDe(h.fundadores[0], h.fundadores[1]) : t.historia.sinEquipo;
  return (
    <div className="relative z-10 mx-auto -mt-3 flex max-w-[500px] items-center gap-2.5 rounded-[20px] bg-white px-3.5 py-3 text-tinta shadow-float sm:gap-4 sm:px-5">
      <div className="flex shrink-0 items-center -space-x-1.5">
        {Array.from({ length: 5 }, (_, i) =>
          i < n ? (
            <motion.span
              key={`${i}-${ahora[i]?.nombre ?? "x"}`}
              initial={listo && i >= n - (h.nace ? 2 : 1) ? { scale: 0.3, opacity: 0 } : false}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 360, damping: 16 }}
            >
              <Avatar p={ahora[i] ?? null} size={26} borde="#ffffff" className="sm:hidden" />
              <Avatar p={ahora[i] ?? null} size={30} borde="#ffffff" className="hidden sm:grid" />
            </motion.span>
          ) : (
            <span key={`v${i}`} className="size-[26px] rounded-full border-2 border-dashed border-gris-300 bg-white sm:size-[30px]" />
          ),
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-bold leading-tight sm:text-[14.5px]">{n === 0 ? t.historia.sinEquipo : nombre}</p>
        <p className={`truncate text-[12px] sm:text-[13px] ${n >= 5 ? "font-semibold text-azul" : "text-gris-600"}`}>
          {n >= 5 ? t.historia.completo : n === 0 ? t.historia.oculto : falta.length ? t.historia.falta(lista(falta)) : t.historia.quedan(5 - n)}
        </p>
      </div>
      <p className="shrink-0 font-display text-[26px] font-black leading-none tracking-tight sm:text-[36px]">
        <span className="text-azul">{n}</span>
        <span className="text-gris-300">/5</span>
      </p>
    </div>
  );
}
