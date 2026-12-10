"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Heart, LockOpen, TriangleAlert, X } from "lucide-react";
import { mazo, profiles, type Profile } from "@/lib/fixture";
import { useI18n } from "@/lib/i18n";
import { Nudo } from "@/components/brand/Logo";

const AVATAR: Record<Profile["rol"], string> = {
  tecnico: "bg-azul text-white",
  comercial: "bg-tinta text-white",
  producto: "bg-azul-200 text-azul-800",
  diseno: "bg-white text-azul ring-2 ring-inset ring-azul",
};

// Benjamín ya le había dado like a Catalina: su like cierra el match.
const MUTUO = "f02";

export function Mazo() {
  const { t } = useI18n();
  const [i, setI] = useState(0);
  const [decision, setDecision] = useState<"like" | "pass" | null>(null);
  const [match, setMatch] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setDecision(mazo[i % mazo.length].like ? "like" : "pass"), 1700);
    const t2 = setTimeout(() => {
      const c = mazo[i % mazo.length];
      if (c.like && c.profile_id === MUTUO) setMatch(true);
      setDecision(null);
      setI((x) => x + 1);
    }, 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [i]);

  useEffect(() => {
    if (!match) return;
    const t = setTimeout(() => setMatch(false), 3800);
    return () => clearTimeout(t);
  }, [match]);

  const visibles = [0, 1, 2].map((k) => ({ k: i + k, c: mazo[(i + k) % mazo.length] }));

  return (
    <div className="relative mx-auto h-[540px] w-full max-w-[400px] sm:h-[560px]">
      <AnimatePresence initial={false}>
        {visibles
          .slice()
          .reverse()
          .map(({ k, c }, idx) => {
            const pos = 2 - idx; // 0 = arriba
            const p = profiles.find((x) => x.id === c.profile_id)!;
            const arriba = pos === 0;
            return (
              <motion.article
                key={k}
                custom={c.like}
                initial={{ scale: 0.9, y: 36, opacity: 0 }}
                animate={{
                  scale: 1 - pos * 0.05,
                  y: pos * 26,
                  opacity: 1,
                  rotate: arriba && decision ? (decision === "like" ? 4 : -4) : 0,
                  x: arriba && decision ? (decision === "like" ? 18 : -18) : 0,
                }}
                exit={{
                  x: c.like ? 460 : -460,
                  rotate: c.like ? 18 : -18,
                  opacity: 0,
                  transition: { duration: 0.45, ease: "easeIn" },
                }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                style={{ zIndex: 10 - pos }}
                className="absolute inset-x-0 top-0 flex h-[470px] flex-col rounded-[28px] bg-white p-6 shadow-float ring-1 ring-black/5 sm:h-[480px]"
              >
                <header className="flex items-center gap-3.5">
                  <span className={`grid size-14 place-items-center rounded-2xl font-display text-[24px] font-black ${AVATAR[p.rol]}`}>
                    {p.nombre[0]}
                  </span>
                  <div>
                    <h3 className="font-display text-[24px] font-black leading-tight tracking-tight">{p.nombre}</h3>
                    <p className="text-[13.5px] text-gris-600">
                      {t.rol[p.rol]} · {t.mazo.ded[p.dedicacion]}
                    </p>
                  </div>
                </header>
                <p className="mt-4 text-[16px] leading-snug text-tinta">“{t.demo?.frases[p.id] ?? p.frase}”</p>

                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl bg-azul-50 p-4 ring-1 ring-azul/10">
                    <h4 className="flex items-center gap-2 text-[13px] font-bold text-azul-700">
                      <Check className="size-4" strokeWidth={3} /> {t.mazo.porQue}
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-snug text-tinta">{t.demo?.insights[p.id]?.por_que ?? c.insight.por_que}</p>
                  </div>
                  <div className="rounded-2xl bg-gris-100 p-4">
                    <h4 className="flex items-center gap-2 text-[13px] font-bold text-tinta">
                      <TriangleAlert className="size-4" strokeWidth={2.4} /> {t.mazo.choque}
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-snug text-gris-700">{t.demo?.insights[p.id]?.choque ?? c.insight.choque}</p>
                  </div>
                </div>

                <footer className="mt-auto flex items-center justify-center gap-5 pt-4">
                  <span
                    className={`grid size-14 place-items-center rounded-full ring-1 transition ${
                      arriba && decision === "pass" ? "bg-tinta text-white ring-tinta" : "bg-white text-gris-600 ring-gris-300"
                    }`}
                  >
                    <X className="size-6" strokeWidth={2.6} />
                  </span>
                  <span
                    className={`grid size-14 place-items-center rounded-full transition ${
                      arriba && decision === "like" ? "scale-110 bg-azul text-white" : "bg-azul-100 text-azul"
                    }`}
                  >
                    <Heart className="size-6" strokeWidth={2.6} fill="currentColor" />
                  </span>
                </footer>

                {arriba && decision && (
                  <motion.span
                    initial={{ opacity: 0, scale: 1.3 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`absolute top-7 rounded-xl border-[3px] px-3 py-1 font-display text-[20px] font-black uppercase tracking-wide ${
                      decision === "like"
                        ? "right-6 rotate-[10deg] border-azul text-azul"
                        : "right-6 -rotate-[10deg] border-tinta text-tinta"
                    }`}
                  >
                    {decision === "like" ? t.mazo.like : t.mazo.pass}
                  </motion.span>
                )}
              </motion.article>
            );
          })}
      </AnimatePresence>

      <AnimatePresence>
        {match && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute inset-x-3 bottom-0 z-20 flex items-center gap-3 rounded-2xl bg-azul p-4 text-white shadow-float"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15">
              <Nudo size={28} />
            </span>
            <div className="min-w-0 flex-1 text-[14px] leading-snug">
              <p className="font-bold">{t.mazo.matchT}</p>
              <p className="text-white/85">{t.mazo.matchP}</p>
              <motion.p
                initial={{ filter: "blur(6px)", opacity: 0.4 }}
                animate={{ filter: "blur(0px)", opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="mt-2 flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 font-mono text-[12.5px] text-azul-700"
              >
                <LockOpen className="size-3.5 shrink-0" strokeWidth={2.6} />
                <span className="truncate">linkedin.com/in/benjamin</span>
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
