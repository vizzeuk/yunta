"use client";

import { Check, TriangleAlert } from "lucide-react";
import { motion } from "motion/react";
import type { TEXTOS } from "@/lib/i18n-app";
import { AVATAR, type Ficha, type Perfil } from "./tipos";

type Props = {
  perfil: Perfil;
  ficha: Ficha | null;
  t: (typeof TEXTOS)["es"];
  /** Animación de entrada escalonada (la ficha recién creada). */
  revelar?: boolean;
  /** Bloque extra (por qué calzan / dónde chocan) en el mazo. */
  extra?: React.ReactNode;
  compacta?: boolean;
};

const item = {
  oculto: { opacity: 0, y: 14 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.15 + i * 0.12, type: "spring" as const, stiffness: 260, damping: 24 } }),
};

export function FichaFounder({ perfil, ficha, t, revelar = false, extra, compacta = false }: Props) {
  const anim = (i: number) =>
    revelar ? { variants: item, initial: "oculto", animate: "visible", custom: i } : {};
  return (
    <article className="relative rounded-[28px] bg-white p-5 shadow-float ring-1 ring-black/5 sm:p-6">
      <motion.header {...anim(0)} className="flex items-center gap-3.5">
        <span className={`grid size-14 shrink-0 place-items-center rounded-2xl font-display text-[24px] font-black ${AVATAR[perfil.rol]}`}>
          {perfil.nombre.slice(0, 1).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-display text-[24px] font-black leading-tight tracking-tight">{perfil.nombre}</h3>
            {perfil.es_respaldo && (
              <span className="shrink-0 rounded-md bg-gris-100 px-1.5 py-0.5 font-mono text-[10px] text-gris-600">
                {t.comun.ejemplo}
              </span>
            )}
          </div>
          <p className="text-[13.5px] leading-snug text-gris-600">
            {t.rol[perfil.rol]} · {t.ded[perfil.dedicacion]}
            {!compacta && <> · {t.exp[perfil.emprendio]}</>}
          </p>
        </div>
      </motion.header>

      {ficha ? (
        <motion.p {...anim(1)} className={`mt-4 leading-snug text-tinta ${compacta ? "text-[15px] line-clamp-3" : "text-[17px]"}`}>
          {ficha.resumen}
        </motion.p>
      ) : (
        <p className="mt-4 text-[16px] leading-snug text-tinta">“{perfil.frase}”</p>
      )}

      {ficha && ficha.superpoderes.length > 0 && (
        <motion.div {...anim(2)} className="mt-4">
          <h4 className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gris-600">{t.comun.superpoderes}</h4>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {ficha.superpoderes.map((s) => (
              <li key={s} className="flex items-center gap-1 rounded-xl bg-azul-50 px-2.5 py-1 text-[13.5px] font-semibold text-azul-700 ring-1 ring-azul/15">
                <Check className="size-3.5" strokeWidth={3} /> {s}
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {extra}

      {ficha && !compacta && (
        <motion.dl {...anim(3)} className="mt-4 grid gap-3 sm:grid-cols-2">
          {ficha.estilo && (
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gris-600">{t.comun.estilo}</dt>
              <dd className="mt-1 text-[14.5px] leading-snug">{ficha.estilo}</dd>
            </div>
          )}
          {ficha.busca && (
            <div>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gris-600">{t.comun.busca}</dt>
              <dd className="mt-1 text-[14.5px] leading-snug">{ficha.busca}</dd>
            </div>
          )}
        </motion.dl>
      )}

      {ficha && !compacta && ficha.alertas.length > 0 && (
        <motion.div {...anim(4)} className="mt-4 rounded-2xl bg-gris-100 p-3.5">
          <h4 className="flex items-center gap-2 text-[13px] font-bold text-tinta">
            <TriangleAlert className="size-4 text-gris-700" strokeWidth={2.4} /> {t.comun.fricciones}
          </h4>
          <ul className="mt-1.5 space-y-1 text-[13.5px] leading-snug text-gris-700">
            {ficha.alertas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </motion.div>
      )}

      {ficha && !(compacta && perfil.es_respaldo) && (
        <motion.footer
          {...anim(5)}
          className="mt-4 flex items-center justify-between gap-3 border-t border-gris-200 pt-3 text-[12.5px] text-gris-600"
        >
          {!compacta ? <span className="line-clamp-2 italic">“{perfil.frase}”</span> : <span />}
          <span className={`shrink-0 font-mono text-[10.5px] ${ficha.fuente === "ia" ? "text-azul" : "text-gris-600"}`}>
            {ficha.fuente === "ia" ? t.comun.lecturaIA : t.comun.plantilla}
          </span>
        </motion.footer>
      )}
    </article>
  );
}
