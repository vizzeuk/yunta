"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Heart, LockOpen, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Nudo } from "@/components/brand/Logo";
import { Yunti } from "@/components/brand/Yunti";

// Línea de tiempo de la demo (ms). Se repite sola, sin clics.
const TOTAL = 14800;
const TAPS = [900, 2050, 3200]; // pregunta 1, 2 y 3
const ELEGIDA = [0, 0, 0];
const F_FRASE = 3600;
const F_IA = 5600;
const F_FICHA = 6800;
const F_SWIPE = 8100;
const F_MATCH = 10700;
const F_CONTACTO = 11700;
const F_EQUIPO = 12500;

const paso = (e: number) => (e < F_IA ? 0 : e < F_SWIPE ? 1 : e < F_MATCH ? 2 : 3);
const LIMITES = [0, F_IA, F_SWIPE, F_MATCH, TOTAL];

const CONFETI = Array.from({ length: 16 }, (_, i) => {
  const ang = (i / 16) * Math.PI * 2;
  const r = 90 + (i % 3) * 30;
  return {
    x: Math.cos(ang) * r,
    y: Math.sin(ang) * r - 30,
    c: ["#ffffff", "#bcd0ff", "#0b0f1a", "#8db2ff"][i % 4],
    rot: (i * 47) % 360,
    w: i % 2 ? 8 : 6,
  };
});

function useReloj(congelado: boolean) {
  const [e, setE] = useState(congelado ? F_CONTACTO + 600 : 0);
  useEffect(() => {
    if (congelado) return;
    const t0 = performance.now();
    const id = setInterval(() => setE((performance.now() - t0) % TOTAL), 70);
    return () => clearInterval(id);
  }, [congelado]);
  return e;
}

function Dedo({ tap }: { tap: boolean }) {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0, scale: 1.4 }}
      animate={{ opacity: 1, scale: tap ? 0.8 : 1 }}
      transition={{ duration: 0.25 }}
      className="pointer-events-none absolute right-5 top-1/2 z-10 size-7 -translate-y-1/2 rounded-full bg-tinta/25 ring-2 ring-tinta/40"
    />
  );
}

function Pantalla({ e }: { e: number }) {
  const { t } = useI18n();
  const c = t.como;

  // 1. Preguntas
  if (e < F_FRASE) {
    const qi = e < TAPS[0] + 350 ? 0 : e < TAPS[1] + 350 ? 1 : 2;
    const [titulo, ops] = c.qs[qi];
    const elegida = e > TAPS[qi];
    return (
      <motion.div key={`q${qi}`} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex h-full flex-col">
        <div className="flex gap-1">
          {[0, 1, 2].map((k) => (
            <span key={k} className={`h-1.5 flex-1 rounded-full ${k <= qi ? "bg-azul" : "bg-gris-200"}`} />
          ))}
        </div>
        <p className="mt-5 text-[11.5px] font-medium text-gris-600">{c.pregunta(qi + 1)}</p>
        <p className="mt-1 font-display text-[24px] font-black leading-tight tracking-tight">{titulo}</p>
        <div className="mt-5 grid gap-2">
          {ops.map((o, k) => {
            const activa = elegida && k === ELEGIDA[qi];
            return (
              <div
                key={o}
                className={`relative flex items-center justify-between rounded-2xl px-4 py-3.5 text-[14px] font-semibold transition-colors ${
                  activa ? "bg-azul text-white" : "bg-gris-100 text-tinta"
                }`}
              >
                {o}
                {activa && <Check className="size-4" strokeWidth={3} />}
                {k === ELEGIDA[qi] && e > TAPS[qi] - 500 && e < TAPS[qi] + 250 && <Dedo tap={e > TAPS[qi] - 120} />}
              </div>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // 2. La frase
  if (e < F_IA) {
    const n = Math.max(0, Math.min(c.fraseTxt.length, Math.floor((e - F_FRASE - 200) / 26)));
    const lista = n >= c.fraseTxt.length;
    return (
      <motion.div key="frase" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="flex h-full flex-col">
        <p className="text-[11.5px] font-medium text-gris-600">{c.fraseAyuda}</p>
        <p className="mt-1 font-display text-[24px] font-black tracking-tight">{c.frase}</p>
        <div className="mt-5 min-h-[120px] rounded-2xl bg-gris-100 p-4 text-[15px] leading-snug text-tinta ring-2 ring-azul/40">
          {c.fraseTxt.slice(0, n)}
          <span className="latido ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-azul" />
        </div>
        <div
          className={`relative mt-auto rounded-full py-3.5 text-center text-[14px] font-bold transition-colors ${
            lista ? "bg-azul text-white" : "bg-gris-200 text-gris-400"
          }`}
        >
          {c.listo}
          {lista && e > F_IA - 700 && <Dedo tap={e > F_IA - 250} />}
        </div>
      </motion.div>
    );
  }

  // 3. La IA arma la ficha
  if (e < F_FICHA) {
    const hechos = Math.floor((e - F_IA) / 380);
    return (
      <motion.div key="ia" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex h-full flex-col items-center justify-center text-center">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
          className="grid size-16 place-items-center rounded-[20px] bg-azul"
        >
          <Nudo size={44} />
        </motion.span>
        <p className="mt-5 font-display text-[18px] font-black tracking-tight">{c.armando}</p>
        <ul className="mt-4 space-y-2 text-left text-[13px]">
          {c.pasosIA.map((p, k) => (
            <li key={p} className={`flex items-center gap-2 ${k < hechos ? "text-tinta" : "text-gris-400"}`}>
              <span className={`grid size-4 place-items-center rounded-full ${k < hechos ? "bg-azul text-white" : "bg-gris-200"}`}>
                {k < hechos && <Check className="size-3" strokeWidth={3.4} />}
              </span>
              {p}
            </li>
          ))}
        </ul>
      </motion.div>
    );
  }

  if (e < F_SWIPE) {
    return (
      <motion.div key="ficha" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex h-full flex-col">
        <p className="flex items-center gap-1.5 text-[12px] font-bold text-azul">
          <Check className="size-3.5" strokeWidth={3} /> {c.fichaLista}
        </p>
        <div className="mt-3 rounded-[22px] bg-white p-4 shadow-card ring-1 ring-black/5">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-azul font-display text-[22px] font-black text-white">C</span>
            <div>
              <p className="font-display text-[20px] font-black leading-tight">Catalina</p>
              <p className="text-[12px] text-gris-600">Tech · Full-time</p>
            </div>
          </div>
          <p className="mt-3 text-[13px] font-semibold text-gris-600">{t.ficha.superpoderes}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {c.chips.map((x, k) => (
              <motion.span
                key={x}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + k * 0.15 }}
                className="rounded-lg bg-azul-50 px-2 py-1 text-[12px] font-semibold text-azul-700 ring-1 ring-azul/15"
              >
                {x}
              </motion.span>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-gris-100 p-2.5 text-[12px] leading-snug text-gris-700">
            <b className="text-tinta">{t.ficha.fricciones}:</b> {t.demo?.ficha.alertas[0] ?? "Puede adelantarse a construir antes de validar."}
          </div>
        </div>
      </motion.div>
    );
  }

  // 4. Swipe
  if (e < F_MATCH) {
    const k = e - F_SWIPE;
    const x = k < 700 ? 0 : k < 1500 ? ((k - 700) / 800) * 70 : k < 1900 ? 70 : 420;
    const rot = x / 6;
    return (
      <motion.div key="swipe" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative flex h-full flex-col">
        <div className="absolute inset-x-3 top-4 h-[330px] rounded-[22px] bg-white shadow-card ring-1 ring-black/5" />
        <motion.div
          animate={{ x, rotate: rot }}
          transition={{ type: "spring", stiffness: 160, damping: 22 }}
          className="relative h-[340px] rounded-[22px] bg-white p-4 shadow-float ring-1 ring-black/5"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-tinta font-display text-[22px] font-black text-white">B</span>
            <div>
              <p className="font-display text-[20px] font-black leading-tight">Benjamín</p>
              <p className="text-[12px] text-gris-600">{t.rol.comercial} · Part-time</p>
            </div>
          </div>
          <p className="mt-3 text-[13.5px] leading-snug">“{t.demo?.frases.f02 ?? "Vendí software a pymes cinco años. Busco a quien lo construya conmigo."}”</p>
          <div className="mt-3 rounded-xl bg-azul-50 p-3 ring-1 ring-azul/10">
            <p className="flex items-center gap-1.5 text-[12px] font-bold text-azul-700">
              <Check className="size-3.5" strokeWidth={3} /> {c.porQue}
            </p>
            <p className="mt-1 text-[12.5px] leading-snug">{c.porQueTxt}</p>
          </div>
          {k > 1000 && (
            <motion.span
              initial={{ opacity: 0, scale: 1.3 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute right-4 top-4 rotate-[10deg] rounded-lg border-[3px] border-azul px-2 py-0.5 font-display text-[14px] font-black uppercase text-azul"
            >
              {c.meInteresa}
            </motion.span>
          )}
          {k > 500 && k < 1900 && (
            <span className="pointer-events-none absolute bottom-24 left-1/2 size-8 rounded-full bg-tinta/25 ring-2 ring-tinta/40" />
          )}
        </motion.div>
        <div className="mt-auto flex justify-center gap-5 pb-1">
          <span className="grid size-12 place-items-center rounded-full bg-white text-gris-600 ring-1 ring-gris-300">
            <X className="size-5" strokeWidth={2.6} />
          </span>
          <span className={`grid size-12 place-items-center rounded-full transition ${k > 1000 ? "scale-110 bg-azul text-white" : "bg-azul-100 text-azul"}`}>
            <Heart className="size-5" strokeWidth={2.6} fill="currentColor" />
          </span>
        </div>
      </motion.div>
    );
  }

  // 5. Match, contacto y equipo
  const contacto = e > F_CONTACTO;
  const equipo = e > F_EQUIPO;
  return (
    <motion.div
      key="match"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative -m-5 flex h-[calc(100%+40px)] flex-col items-center overflow-hidden bg-azul px-5 pt-12 text-white"
    >
      <div className="pointer-events-none absolute left-1/2 top-[120px]">
        {CONFETI.map((p, i) => (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: p.x, y: p.y + 60, opacity: 0, rotate: p.rot }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="absolute block rounded-[2px]"
            style={{ width: p.w, height: p.w * 1.6, background: p.c }}
          />
        ))}
      </div>
      <motion.p
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
        className="titulo text-[34px]"
      >
        {c.match}
      </motion.p>
      <div className="mt-6 flex items-center">
        <span className="grid size-16 place-items-center rounded-full bg-white font-display text-[26px] font-black text-azul ring-4 ring-azul">C</span>
        <span className="z-10 -mx-3 grid size-11 place-items-center rounded-full bg-tinta ring-4 ring-azul">
          <Nudo size={28} fondo="var(--tinta)" />
        </span>
        <span className="grid size-16 place-items-center rounded-full bg-tinta font-display text-[26px] font-black text-white ring-4 ring-azul">B</span>
      </div>
      <p className="mt-3 text-[14px] text-white/85">Catalina · Benjamín</p>

      <div className="mt-6 w-full rounded-2xl bg-white p-3.5 text-tinta">
        <p className="flex items-center gap-1.5 text-[12px] font-bold text-azul">
          <LockOpen className="size-3.5" strokeWidth={2.6} /> {c.contacto}
        </p>
        <motion.p
          animate={{ filter: contacto ? "blur(0px)" : "blur(5px)", opacity: contacto ? 1 : 0.5 }}
          transition={{ duration: 0.6 }}
          className="mt-1.5 truncate font-mono text-[13px] text-azul-700"
        >
          linkedin.com/in/benjamin
        </motion.p>
      </div>

      <AnimatePresence>
        {equipo && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mt-3 w-full rounded-2xl bg-tinta p-3.5"
          >
            <div className="flex items-center justify-between">
              <p className="whitespace-nowrap font-display text-[16px] font-black">{c.equipo}</p>
              <div className="flex gap-1.5">
                <span className="size-5 rounded-full bg-azul ring-2 ring-white/30" />
                <span className="size-5 rounded-full bg-white" />
                {[0, 1, 2].map((k) => (
                  <span key={k} className="size-5 rounded-full border-2 border-dashed border-white/35" />
                ))}
              </div>
            </div>
            <p className="mt-1 text-[12px] text-white/65">{c.falta}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 180, damping: 16 }}
        className="pointer-events-none mt-auto"
      >
        <Yunti pose="celebra" size={equipo ? 86 : 120} />
      </motion.div>
    </motion.div>
  );
}

export function DemoTelefono() {
  const { t } = useI18n();
  const reducido = useReducedMotion();
  const e = useReloj(!!reducido);
  const activo = paso(e);

  return (
    <section id="demo" className="mx-auto max-w-[1200px] px-5 pb-6 pt-20 sm:px-8 sm:pt-28">
      <div className="mb-10 lg:hidden">
        <h2 className="titulo text-[40px] sm:text-[56px]">{t.como.t}</h2>
        <p className="mt-4 text-[17px] leading-relaxed text-gris-600">{t.como.p}</p>
      </div>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div className="order-2 lg:order-1">
          <div className="hidden lg:block">
            <h2 className="titulo text-[56px]">{t.como.t}</h2>
            <p className="mt-5 max-w-[460px] text-[18px] leading-relaxed text-gris-600">{t.como.p}</p>
          </div>
          <ol className="grid max-w-[480px] gap-2.5 lg:mt-8">
            {t.como.pasos.map(([titulo, d], i) => {
              const on = i === activo;
              const hecho = i < activo;
              const avance = on ? Math.min(1, (e - LIMITES[i]) / (LIMITES[i + 1] - LIMITES[i])) : hecho ? 1 : 0;
              return (
                <li
                  key={titulo}
                  className={`relative overflow-hidden rounded-[20px] p-4 transition-all duration-300 sm:p-5 ${
                    on ? "bg-white shadow-card ring-1 ring-azul/25" : "ring-1 ring-transparent"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full font-display text-[15px] font-black transition-colors ${
                        on ? "bg-azul text-white" : hecho ? "bg-azul-100 text-azul" : "bg-gris-200 text-gris-600"
                      }`}
                    >
                      {hecho ? <Check className="size-4" strokeWidth={3} /> : i + 1}
                    </span>
                    <div>
                      <p className={`font-display text-[19px] font-black tracking-tight ${on ? "text-tinta" : "text-gris-700"}`}>{titulo}</p>
                      <p className={`mt-0.5 text-[14.5px] leading-snug ${on ? "text-gris-600" : "text-gris-400"}`}>{d}</p>
                    </div>
                  </div>
                  {on && (
                    <span className="absolute inset-x-0 bottom-0 h-[3px] bg-azul-100">
                      <span className="block h-full bg-azul" style={{ width: `${avance * 100}%` }} />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        {/* teléfono */}
        <div className="order-1 mx-auto lg:order-2">
          <div className="relative w-[300px] rounded-[48px] bg-tinta p-3 shadow-[0_40px_80px_-30px_rgb(20_47_128/0.55)] ring-1 ring-black/40">
            <div className="relative h-[600px] overflow-hidden rounded-[38px] bg-fondo">
              <div className="flex items-center justify-between px-7 pt-3.5 text-[12px] font-semibold text-tinta">
                <span>20:58</span>
                <span className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-tinta" />
                <span className="flex gap-1">
                  <span className="h-2.5 w-4 rounded-sm bg-tinta" />
                </span>
              </div>
              <div className="h-[calc(100%-36px)] px-5 pb-5 pt-6">
                <Pantalla e={e} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
