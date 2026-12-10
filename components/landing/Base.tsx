"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLiveFounders } from "@/lib/live";
import { textoEvento, useI18n } from "@/lib/i18n";

const sql = (c1: string, c2: string, c3: string) => `${c1}
create trigger swipes_match
  after insert on swipes
  for each row execute function on_swipe();
  ${c2}

${c3}
create policy "contacto desbloqueado"
  on profile_private for select
  using ( is_unlocked(auth.uid(), profile_id) );`;

function Linea({ texto }: { texto: string }) {
  const c = texto.indexOf("--");
  const codigo = c >= 0 ? texto.slice(0, c) : texto;
  const comentario = c >= 0 ? texto.slice(c) : "";
  const partes: { t: string; k: "kw" | "str" | "fn" | "txt" }[] = [];
  const re = /("[^"]*")|\b(create|trigger|after|insert|on|for|each|row|execute|function|policy|select|using)\b|\b(on_swipe|is_unlocked|auth\.uid)\b/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(codigo))) {
    if (m.index > last) partes.push({ t: codigo.slice(last, m.index), k: "txt" });
    partes.push({ t: m[0], k: m[1] ? "str" : m[2] ? "kw" : "fn" });
    last = m.index + m[0].length;
  }
  if (last < codigo.length) partes.push({ t: codigo.slice(last), k: "txt" });
  return (
    <div className="min-h-[1.6em] whitespace-pre">
      {partes.map((p, i) => (
        <span
          key={i}
          className={
            p.k === "kw" ? "text-azul-300" : p.k === "str" ? "text-supa" : p.k === "fn" ? "text-white" : "text-white/75"
          }
        >
          {p.t}
        </span>
      ))}
      {comentario && <span className="text-white/40">{comentario}</span>}
    </div>
  );
}

function SupabaseLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size * (113 / 109)} viewBox="0 0 109 113" fill="none" aria-label="Supabase">
      <path
        d="M63.708 110.284c-2.86 3.601-8.658 1.628-8.727-2.97l-1.007-67.251h45.22c8.19 0 12.758 9.46 7.665 15.874l-43.151 54.347Z"
        fill="#249361"
      />
      <path
        d="M45.317 2.071c2.86-3.601 8.657-1.628 8.726 2.97l.442 67.251H9.83c-8.19 0-12.759-9.46-7.665-15.875L45.317 2.072Z"
        fill="#3ECF8E"
      />
    </svg>
  );
}

export function Base() {
  const s = useLiveFounders();
  const { t } = useI18n();
  const cifras: [number, string][] = [
    [s.stats.founders, t.vivo.founders],
    [s.stats.matches, t.vivo.matches],
    [s.stats.equipos, t.vivo.equipos],
  ];
  return (
    <section id="base" className="px-2 sm:px-3">
      <div className="relative overflow-hidden rounded-[28px] bg-tinta text-white sm:rounded-[36px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 -top-40 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgb(47_107_255/0.28),transparent)]"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
          <div className="flex items-center gap-2.5 text-[14px] font-semibold text-white/80">
            <SupabaseLogo /> {t.base.sello}
          </div>
          <h2 className="titulo mt-5 max-w-[780px] text-[40px] sm:text-[60px]">{t.base.t}</h2>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-white/70 sm:text-[18px]">
            {t.base.p}
          </p>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
            <div className="overflow-hidden rounded-[22px] bg-white/[0.04] ring-1 ring-white/10">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[12px] text-white/50">
                <span>supabase/migrations/001_yunta.sql</span>
                <span className="flex items-center gap-1.5 text-supa">
                  <span className="size-1.5 rounded-full bg-supa" /> {t.base.aplicada}
                </span>
              </div>
              <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.6] sm:text-[13.5px]">
                {sql(t.base.c1, t.base.c2, t.base.c3).split("\n").map((l, i) => (
                  <Linea key={i} texto={l} />
                ))}
              </pre>
            </div>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-2 rounded-[22px] bg-white/[0.04] p-5 ring-1 ring-white/10">
                {cifras.map(([n, l]) => (
                  <div key={l}>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.div
                        key={n}
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -14, opacity: 0 }}
                        className="font-display text-[44px] font-black leading-none tabular-nums sm:text-[56px]"
                      >
                        {n}
                      </motion.div>
                    </AnimatePresence>
                    <div className="mt-2 text-[13px] text-white/60">{l}</div>
                  </div>
                ))}
                <p className="col-span-3 mt-3 flex items-center gap-2 border-t border-white/10 pt-3 text-[12.5px] text-white/60">
                  <span className="latido size-1.5 rounded-full bg-supa" />
                  <span className="truncate">{s.eventos[0] ? textoEvento(s.eventos[0], t) : ""}</span>
                </p>
              </div>
              <ul className="grid grid-cols-2 gap-2 text-[13.5px]">
                {t.base.chips.map(([titulo, d]) => (
                  <li key={titulo} className="rounded-2xl bg-white/[0.04] px-4 py-3 ring-1 ring-white/10">
                    <b className="block font-semibold text-white">{titulo}</b>
                    <span className="text-white/55">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
