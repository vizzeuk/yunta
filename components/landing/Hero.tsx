"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Yunti } from "@/components/brand/Yunti";
import type { ComponentType } from "react";
import { Constelacion } from "./Constelacion";
import { OpcionA } from "./hero-opciones/A";
import { OpcionB } from "./hero-opciones/B";
import { OpcionC } from "./hero-opciones/C";
import { OpcionD } from "./hero-opciones/D";
import { Idioma } from "./Idioma";
import { useI18n } from "@/lib/i18n";

export type HeroVariante = "constelacion" | "a" | "b" | "c" | "d";

/** Qué muestra la derecha del hero. Las cuatro opciones se ven juntas en /hero-opciones. */
export const HERO_VARIANTE: HeroVariante = "a";

// `mascota`: el hero pone la pajarita junto al componente (C la trae dentro).
const VISUAL: Record<HeroVariante, { Componente: ComponentType; mascota: boolean }> = {
  constelacion: { Componente: Constelacion, mascota: true },
  a: { Componente: OpcionA, mascota: true },
  b: { Componente: OpcionB, mascota: true },
  c: { Componente: OpcionC, mascota: false },
  d: { Componente: OpcionD, mascota: true },
};

export function Hero({ variante = HERO_VARIANTE, nav = true }: { variante?: HeroVariante; nav?: boolean }) {
  const { t } = useI18n();
  const { Componente, mascota } = VISUAL[variante];
  return (
    <section className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="puntos-claros relative overflow-hidden rounded-[28px] bg-azul text-white sm:rounded-[36px]">
        {/* luz suave de la marca detrás del producto */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-10 hidden size-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.22),transparent)] lg:block"
        />

        {nav && (
        <nav className="relative z-10 mx-auto flex max-w-[1280px] items-center justify-between px-5 py-5 sm:px-8">
          <Logo tono="claro" size={34} />
          <div className="flex items-center gap-3 text-[14px] font-medium text-white/85 sm:gap-6">
            <a href="#ficha" className="hidden hover:text-white md:block">{t.nav.como}</a>
            <a href="#match" className="hidden hover:text-white md:block">{t.nav.equipos}</a>
            <a href="#feed" className="hidden hover:text-white md:block">{t.nav.feed}</a>
            <Idioma />
            <Link
              href="/empezar"
              className="hidden rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-azul shadow-sm transition hover:bg-azul-50 min-[400px]:block"
            >
              {t.nav.cta}
            </Link>
          </div>
        </nav>
        )}

        <div className="relative z-10 mx-auto grid max-w-[1280px] gap-10 px-5 pb-8 pt-6 sm:px-8 lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-14 lg:pb-16 lg:pt-10">
          <div className="min-w-0 max-w-[560px]">
            <h1 className="titulo text-[50px] sm:text-[68px] lg:text-[80px]">
              {t.hero.t1} <span className="text-[#cddcff]">{t.hero.t2}</span>
            </h1>
            <p className="mt-6 max-w-[470px] text-[17px] leading-relaxed text-white/85 sm:text-[19px]">
              {t.hero.sub}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/empezar"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[16px] font-bold text-azul shadow-[0_10px_30px_-10px_rgb(0_0_0/0.45)] transition hover:-translate-y-0.5"
              >
                {t.nav.cta}
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" strokeWidth={2.6} />
              </Link>
              <a
                href="#mazo"
                className="rounded-full px-5 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/35 transition hover:bg-white/10"
              >
                {t.hero.cta2}
              </a>
            </div>
            <p className="mt-5 text-[13px] text-white/70">{t.hero.nota}</p>
          </div>

          <div className="relative mt-8 min-w-0 lg:mt-0">
            {mascota && (
              <div className="pointer-events-none absolute -top-[74px] right-3 lg:hidden">
                <Yunti pose="saluda" size={74} />
              </div>
            )}
            <Componente />
            {mascota && (
              <div className="pointer-events-none absolute -left-[118px] bottom-[-18px] hidden lg:block xl:-left-[138px]">
                <Yunti pose="saluda" size={132} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
