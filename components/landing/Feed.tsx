"use client";

import { motion } from "motion/react";
import { CalendarClock } from "lucide-react";
import { HOY, feed } from "@/lib/fixture";
import { useI18n } from "@/lib/i18n";
import { LogoIcono } from "@/components/brand/Logo";

function dias(fecha: string) {
  return Math.round((Date.parse(fecha) - Date.parse(HOY)) / 86_400_000);
}

const EQUIPO: { l: string; c: string }[] = [
  { l: "C", c: "bg-azul text-white" },
  { l: "B", c: "bg-tinta text-white" },
  { l: "F", c: "bg-azul-200 text-azul-800" },
  { l: "V", c: "bg-white text-azul ring-2 ring-inset ring-azul" },
];

// Orden de los avisos: el que más importa primero (Corfo, cierra en 12 días).
const ORDEN = ["i3", "i2", "i4", "i1"];

export function Feed() {
  const { t } = useI18n();
  const items = ORDEN.map((id) => feed.find((f) => f.id === id)!).filter(Boolean);

  return (
    <section id="feed" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="titulo text-[40px] sm:text-[56px]">{t.feed.t}</h2>
          <p className="mt-5 max-w-[470px] text-[17px] leading-relaxed text-gris-600 sm:text-[18px]">{t.feed.p}</p>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex -space-x-2">
              {EQUIPO.map((m) => (
                <span
                  key={m.l}
                  className={`grid size-10 place-items-center rounded-full font-display text-[15px] font-black ring-[3px] ring-fondo ${m.c}`}
                >
                  {m.l}
                </span>
              ))}
            </div>
            <div className="text-[14px] leading-tight">
              <p className="font-semibold text-tinta">{t.feed.equipo}</p>
              <p className="text-gris-600">{t.feed.recibieron}</p>
            </div>
          </div>
        </div>

        {/* avisos que le llegan al equipo */}
        <div className="puntos-azules relative rounded-[32px] bg-azul-50 p-3 ring-1 ring-azul/10 sm:p-5">
          <ul className="space-y-3">
            {items.map((it, i) => {
              const d = it.fecha_cierre ? dias(it.fecha_cierre) : null;
              const urgente = d !== null && d < 14;
              const porQue = t.demo?.feed[it.id] ?? it.por_que;
              return (
                <motion.li
                  key={it.id}
                  initial={{ opacity: 0, y: -16, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: i * 0.12, type: "spring", stiffness: 200, damping: 22 }}
                  className={`rounded-[22px] p-4 sm:p-5 ${
                    i === 0 ? "bg-white shadow-float ring-1 ring-azul/25" : "bg-white/85 shadow-card ring-1 ring-black/5"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <LogoIcono size={40} className="shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-[12px] text-gris-600">
                        <span className="truncate">
                          Yunta · {t.feed.para} {t.feed.equipo}
                        </span>
                        <span className="shrink-0">{t.feed.cuando[i]}</span>
                      </div>
                      <p className="mt-1 font-display text-[17px] font-extrabold leading-snug tracking-tight text-tinta sm:text-[18px]">
                        {t.feed.aviso(it.titulo, it.organizacion && !it.titulo.includes(it.organizacion) ? it.organizacion : "")}
                      </p>
                      <p className="mt-1 text-[14px] leading-snug text-gris-600">{porQue}</p>
                      {d !== null && (
                        <p
                          className={`mt-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-bold ${
                            urgente ? "bg-azul text-white" : "bg-gris-100 text-gris-700"
                          }`}
                        >
                          <CalendarClock className="size-3.5" strokeWidth={2.6} />
                          {d <= 0 ? t.feed.hoy : t.feed.enDias(d)}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
