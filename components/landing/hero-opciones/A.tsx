"use client";

// Opción A · Match en vivo. Dos founders reales se acercan desde los lados, los dos dicen
// que sí, se libera el contacto y el equipo suma un asiento. Una dupla a la vez.

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Heart, Lock, LockOpen } from "lucide-react";
import { Nudo } from "@/components/brand/Logo";
import { useI18n } from "@/lib/i18n";
import {
  Avatar,
  EnVivo,
  Simulado,
  rolesFaltantes,
  useHistorial,
  useLista,
  useReproductor,
  type Historia,
  type Persona,
} from "./comun";

const SUAVE = [0.2, 0.7, 0.2, 1] as const;

export function OpcionA() {
  const { historias, fuente } = useHistorial();
  return (
    <MotionConfig reducedMotion="user">
      <Dupla key={fuente} historias={historias} />
    </MotionConfig>
  );
}

function Dupla({ historias }: { historias: Historia[] }) {
  const { t } = useI18n();
  // 0 entran · 1 los dos dicen que sí (match) · 2 contacto · 3 equipo
  const { item: h, fase, clave } = useReproductor(historias, {
    fases: 4,
    msFase: 950,
    msPausa: 3400,
    preferir: (x) => x.n !== null,
  });

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-white text-tinta shadow-float ring-1 ring-black/5">
      <div className="flex items-center justify-between gap-3 border-b border-gris-200 px-5 py-3.5 sm:px-6">
        <EnVivo />
        {h?.simulado && <Simulado />}
      </div>

      <div className="p-4 sm:p-6">
        {h ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={clave}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
            >
              <p className="sr-only">
                {t.historia.avisos.matchT(h.a.nombre, h.b.nombre)}. {t.historia.contacto}.
              </p>
              <Escenario h={h} fase={fase} />
              <Contacto fase={fase} equipo={!!h.n && !h.nace} />
              <Asientos h={h} fase={fase} />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="grid h-[360px] place-items-center text-[14px] text-gris-600">{t.historia.buscando}…</div>
        )}
      </div>
    </div>
  );
}

function Escenario({ h, fase }: { h: Historia; fase: number }) {
  const { t } = useI18n();
  const match = fase >= 1;
  return (
    <div className="relative grid grid-cols-[1fr_56px_1fr] items-center pb-2 pt-4 sm:grid-cols-[1fr_96px_1fr] sm:pb-3 sm:pt-6">
      <Founder p={h.a} lado={-1} match={match} />
      <div className="relative flex flex-col items-center">
        {/* línea que une a los dos */}
        <motion.span
          aria-hidden
          className="absolute top-1/2 z-0 h-[3px] w-[180%] -translate-y-1/2 rounded-full bg-azul sm:w-[140%]"
          initial={false}
          animate={{ scaleX: match ? 1 : 0, opacity: match ? 1 : 0 }}
          transition={{ duration: 0.45, ease: SUAVE }}
        />
        <motion.span
          className="relative z-20 grid size-12 place-items-center rounded-full bg-azul shadow-[0_10px_24px_-8px_rgb(47_107_255/0.7)] ring-[5px] ring-white sm:size-[68px]"
          initial={false}
          animate={{ scale: match ? 1 : 0.4, opacity: match ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 16 }}
        >
          <Nudo size={34} className="sm:hidden" />
          <Nudo size={48} className="hidden sm:block" />
          {match && (
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full bg-azul"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            />
          )}
        </motion.span>
        {/* puntos que esperan antes del match */}
        {!match && (
          <span aria-hidden className="absolute flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="size-1.5 rounded-full bg-gris-300"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }}
              />
            ))}
          </span>
        )}
      </div>
      <Founder p={h.b} lado={1} match={match} />

      <motion.p
        className="col-span-3 mt-2.5 text-center font-display text-[26px] font-black tracking-tight text-azul sm:mt-3 sm:text-[34px]"
        initial={false}
        animate={{ opacity: match ? 1 : 0, y: match ? 0 : 6 }}
        transition={{ duration: 0.35, ease: SUAVE }}
      >
        {t.historia.match}
      </motion.p>
    </div>
  );
}

function Founder({ p, lado, match }: { p: Persona; lado: -1 | 1; match: boolean }) {
  const { t } = useI18n();
  return (
    <motion.div
      className={`relative z-10 rounded-[22px] bg-white px-2 pb-4 pt-5 text-center shadow-card transition-[box-shadow] duration-300 sm:px-4 sm:pb-5 sm:pt-6 ${
        match ? "ring-2 ring-azul" : "ring-1 ring-gris-200"
      }`}
      initial={{ x: 46 * lado, opacity: 0, rotate: 5 * lado }}
      animate={{ x: 0, opacity: 1, rotate: match ? 0 : 3 * lado }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
    >
      <Avatar p={p} size={52} className="mx-auto sm:hidden" />
      <Avatar p={p} size={68} className="mx-auto hidden sm:grid" />
      <p className="mt-3 truncate font-display text-[17px] font-black tracking-tight sm:text-[22px]">{p.nombre}</p>
      {p.rol && <p className="text-[12.5px] text-gris-600 sm:text-[14px]">{t.rol[p.rol]}</p>}
      <motion.span
        className={`absolute -top-2.5 ${lado < 0 ? "-right-2" : "-left-2"} flex items-center gap-1 rounded-full bg-azul px-2 py-1 text-[11px] font-semibold text-white shadow-sm sm:px-2.5 sm:text-[12px]`}
        initial={false}
        animate={{ scale: match ? 1 : 0.6, opacity: match ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 18, delay: lado > 0 ? 0.12 : 0 }}
      >
        <Heart className="size-3 fill-white" strokeWidth={0} />
        <span className="hidden sm:inline">{t.historia.dijoSi}</span>
      </motion.span>
    </motion.div>
  );
}

function Contacto({ fase, equipo }: { fase: number; equipo: boolean }) {
  const { t } = useI18n();
  const libre = fase >= 2;
  return (
    <motion.div
      className="mt-1 flex h-14 items-center gap-3 rounded-2xl px-4 sm:h-[60px] sm:px-5"
      initial={false}
      animate={{ backgroundColor: libre ? "rgb(241 245 255)" : "rgb(238 241 246)" }}
      transition={{ duration: 0.4 }}
    >
      <span
        className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
          libre ? "bg-azul text-white" : "bg-white text-gris-400"
        }`}
      >
        {libre ? <LockOpen className="size-4" strokeWidth={2.4} /> : <Lock className="size-4" strokeWidth={2.4} />}
      </span>
      <div className="min-w-0 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          {libre ? (
            <motion.p
              key="libre"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="truncate text-[14.5px] sm:text-[15.5px]"
            >
              <span className="font-semibold text-azul-700">{t.historia.contacto}</span>
              <span className="text-gris-600"> · {equipo ? t.historia.conEquipo : t.historia.soloEllos}</span>
            </motion.p>
          ) : (
            <motion.div key="oculto" exit={{ opacity: 0 }} className="flex items-center gap-3">
              <span aria-hidden className="hidden h-2.5 w-36 shrink-0 rounded-full bg-gris-300/70 blur-[1.5px] sm:block" />
              <span className="truncate text-[13.5px] text-gris-600">{t.historia.oculto}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Asientos({ h, fase }: { h: Historia; fase: number }) {
  const { t } = useI18n();
  const lista = useLista();
  const listo = fase >= 3;

  if (h.n === null) {
    return (
      <div className="mt-2.5 flex h-[76px] items-center rounded-2xl bg-fondo px-4 text-[14px] text-gris-600 sm:px-5">
        {t.historia.yaTenian} · {t.historia.contacto.toLowerCase()}
      </div>
    );
  }

  // Antes del paso 3 el equipo se ve como estaba: sin b (o sin equipo, si nace).
  const antes = h.nace ? [] : h.miembros.slice(0, -1);
  const ahora = listo ? h.miembros : antes;
  const n = ahora.length;
  const falta = rolesFaltantes(ahora);
  const nombre = h.fundadores ? t.historia.equipoDe(h.fundadores[0], h.fundadores[1]) : "";
  const estado =
    n === 0
      ? t.historia.sinEquipo
      : n >= 5
        ? t.historia.completo
        : h.nace && listo
          ? `${t.historia.nace} · ${falta.length ? t.historia.falta(lista(falta)) : t.historia.quedan(5 - n)}`
          : falta.length
            ? t.historia.falta(lista(falta))
            : t.historia.quedan(5 - n);

  return (
    <div className="mt-2.5 flex items-center gap-3 rounded-2xl bg-fondo px-4 py-3.5 sm:gap-4 sm:px-5">
      <div className="min-w-0 flex-1">
        <p className="font-display text-[15px] font-black leading-tight tracking-tight sm:text-[17px]">
          {n === 0 ? h.a.nombre + t.evento.y + h.b.nombre : nombre}
        </p>
        <p className={`truncate text-[12.5px] sm:text-[13.5px] ${n >= 5 ? "font-semibold text-azul" : "text-gris-600"}`}>{estado}</p>
        <div className="mt-2.5 flex items-center gap-1.5 sm:gap-2">
          {Array.from({ length: 5 }, (_, i) => {
            const m = ahora[i];
            const nuevo = listo && (h.nace ? i < 2 : i === h.miembros.length - 1);
            return i < n ? (
              <motion.span
                key={`${i}-${m?.nombre ?? "x"}`}
                initial={nuevo ? { scale: 0.3, opacity: 0 } : false}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 360, damping: 16, delay: nuevo && h.nace ? i * 0.12 : 0 }}
              >
                <Avatar p={m ?? null} size={30} borde="#f5f7fb" className="sm:hidden" />
                <Avatar p={m ?? null} size={36} borde="#f5f7fb" className="hidden sm:grid" />
              </motion.span>
            ) : (
              <span
                key={`v${i}`}
                className="size-[30px] rounded-full border-2 border-dashed border-gris-300 sm:size-9"
              />
            );
          })}
        </div>
      </div>
      <p className="shrink-0 font-display text-[36px] font-black leading-none tracking-tight sm:text-[52px]">
        <motion.span
          key={n}
          className="inline-block text-azul"
          initial={listo ? { y: 10, opacity: 0 } : false}
          animate={{ y: 0, opacity: 1 }}
        >
          {n}
        </motion.span>
        <span className="text-gris-300">/5</span>
      </p>
    </div>
  );
}
