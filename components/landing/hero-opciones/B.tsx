"use client";

// Opción B · Equipo que se arma. Un equipo real a la vez: la dupla que lo fundó con su match
// y cada founder que se suma, asiento por asiento, hasta 5. Los asientos vacíos dicen qué rol falta.

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Nudo } from "@/components/brand/Logo";
import { useLiveFounders } from "@/lib/live";
import { useI18n } from "@/lib/i18n";
import {
  Avatar,
  EnVivo,
  Simulado,
  equiposDe,
  esFixture,
  rolesFaltantes,
  useLista,
  useReproductor,
  type EquipoVivo,
} from "./comun";

export function OpcionB() {
  const s = useLiveFounders();
  const equipos = equiposDe(s);
  return (
    <MotionConfig reducedMotion="user">
      <Tablero key={esFixture(s) ? "fixture" : "base"} equipos={equipos} />
    </MotionConfig>
  );
}

function Tablero({ equipos }: { equipos: EquipoVivo[] }) {
  const { t } = useI18n();
  const lista = useLista();
  // fase k: hay k + 2 asientos ocupados (0 = la dupla que fundó el equipo)
  const { item: e, fase, clave } = useReproductor(equipos, {
    fases: (x) => Math.min(5, x.miembros.length) - 1,
    msFase: 1250,
    msPausa: 3200,
    preferir: (x) => x.miembros.length >= 3,
  });

  const miembros = e ? e.miembros.slice(0, 5) : [];
  const n = e ? Math.min(miembros.length, fase + 2) : 0;
  const sentados = miembros.slice(0, n);
  const falta = rolesFaltantes(sentados);
  const [a, b] = miembros;
  const nuevo = n > 2 ? miembros[n - 1] : null;

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-white text-tinta shadow-float ring-1 ring-black/5">
      <div className="flex items-center justify-between gap-3 border-b border-gris-200 px-5 py-3.5 sm:px-6">
        <EnVivo />
        {e?.simulado && <Simulado />}
      </div>

      {e ? (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={clave}
            className="px-4 py-5 sm:p-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <div className="flex items-end justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-display text-[22px] font-black leading-tight tracking-tight sm:text-[28px]">
                  {t.historia.equipoDe(a.nombre, b.nombre)}
                </h3>
                <p className={`mt-1 text-[14px] sm:text-[15px] ${n >= 5 ? "font-semibold text-azul" : "text-gris-600"}`}>
                  {n >= 5
                    ? t.historia.completo
                    : falta.length
                      ? t.historia.falta(lista(falta))
                      : t.historia.quedan(5 - n)}
                </p>
              </div>
              <p className="shrink-0 font-display text-[48px] font-black leading-[0.85] tracking-tight sm:text-[64px]">
                <motion.span
                  key={n}
                  className="inline-block text-azul"
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {n}
                </motion.span>
                <span className="text-gris-300">/5</span>
              </p>
            </div>

            {/* asientos */}
            <div className="relative mt-6 grid grid-cols-5 gap-1.5 sm:mt-8 sm:gap-3">
              {/* nudo entre los dos que fundaron el equipo */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-[20%] top-[38%] z-20 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-azul ring-[3px] ring-white sm:size-9"
              >
                <Nudo size={22} className="sm:hidden" />
                <Nudo size={28} className="hidden sm:block" />
              </span>
              {Array.from({ length: 5 }, (_, i) => {
                const m = sentados[i];
                if (m) {
                  const recien = i === n - 1 && n > 2;
                  return (
                    <motion.div
                      key={`m${i}-${m.nombre}`}
                      className={`relative flex aspect-[3/4] min-w-0 flex-col items-center justify-center rounded-[16px] bg-white px-0.5 shadow-card sm:rounded-[22px] sm:px-1 ${
                        recien ? "ring-2 ring-azul" : "ring-1 ring-gris-200"
                      }`}
                      initial={{ y: -28, opacity: 0, scale: 0.92 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                      <Avatar p={m} size={36} className="sm:hidden" />
                      <Avatar p={m} size={54} className="hidden sm:grid" />
                      <p className="mt-2 w-full truncate text-center text-[10.5px] font-bold tracking-tight sm:mt-3 sm:text-[14.5px] sm:tracking-normal">{m.nombre}</p>
                      {m.rol && <p className="hidden text-[12.5px] text-gris-600 sm:block">{t.rol[m.rol]}</p>}
                    </motion.div>
                  );
                }
                const rol = falta[i - n];
                return (
                  <div
                    key={`v${i}`}
                    className="flex aspect-[3/4] min-w-0 flex-col items-center justify-center gap-1.5 rounded-[16px] border-2 border-dashed border-gris-300 bg-fondo px-0.5 text-gris-400 sm:rounded-[22px] sm:px-1"
                  >
                    <Plus className="size-4 sm:size-5" strokeWidth={2.6} />
                    {rol && <span className="w-full truncate text-center text-[9.5px] font-medium tracking-tight text-gris-600 sm:text-[12.5px] sm:tracking-normal">{t.rol[rol]}</span>}
                  </div>
                );
              })}
            </div>

            {/* qué acaba de pasar */}
            <div className="mt-5 flex h-12 items-center gap-3 overflow-hidden rounded-2xl bg-azul-50 px-3.5 sm:mt-6 sm:h-14 sm:px-4">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-azul sm:size-8">
                <Nudo size={20} />
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={n}
                  className="min-w-0 truncate text-[13.5px] sm:text-[15px]"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {nuevo ? (
                    <>
                      <span className="font-semibold">{t.historia.seSumo(nuevo.nombre)}</span>
                      <span className="hidden text-gris-600 sm:inline"> · {t.historia.contacto.toLowerCase()}</span>
                    </>
                  ) : (
                    <span className="font-semibold">{t.historia.nacio(a.nombre, b.nombre)}</span>
                  )}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="grid h-[360px] place-items-center text-[14px] text-gris-600">{t.historia.buscando}…</div>
      )}
    </div>
  );
}
