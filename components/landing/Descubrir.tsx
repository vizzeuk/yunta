"use client";

import { Mazo } from "./Mazo";
import { useI18n } from "@/lib/i18n";

export function Descubrir() {
  const { t } = useI18n();
  return (
    <section id="mazo" className="puntos border-y border-gris-200 bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="lg:order-2">
          <h2 className="titulo text-[40px] sm:text-[56px]">{t.mazo.t}</h2>
          <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-gris-600 sm:text-[18px]">
            {t.mazo.p}
          </p>
          <ul className="mt-8 grid max-w-[460px] gap-3 text-[15px]">
            {t.mazo.puntos.map(([titulo, d]) => (
              <li key={titulo} className="flex gap-3">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-azul" />
                <span>
                  <b className="font-semibold text-tinta">{titulo}.</b> <span className="text-gris-600">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:order-1">
          <Mazo />
        </div>
      </div>
    </section>
  );
}
