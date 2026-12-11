"use client";

import { Hero, HERO_VARIANTE, type HeroVariante } from "@/components/landing/Hero";
import { Idioma } from "@/components/landing/Idioma";
import { Logo } from "@/components/brand/Logo";
import { LiveFoundersProvider } from "@/lib/live";
import { I18nProvider } from "@/lib/i18n";

const OPCIONES: { v: HeroVariante; id: string; nombre: string; p: string }[] = [
  {
    v: "a",
    id: "a",
    nombre: "A · Match en vivo",
    p: "Dos founders reales se acercan desde los lados, los dos dicen que sí, se libera el contacto y el equipo suma un asiento. Una dupla a la vez.",
  },
  {
    v: "b",
    id: "b",
    nombre: "B · Equipo que se arma",
    p: "Un equipo real a la vez: la dupla que lo fundó y cada founder que se suma, asiento por asiento, hasta 5. Los asientos vacíos dicen qué rol falta.",
  },
  {
    v: "c",
    id: "c",
    nombre: "C · Avisos",
    p: "Los eventos reales llegan como notificaciones: match y contacto, el equipo que nace o crece y la convocatoria que le calza. La pajarita trae cada aviso.",
  },
  {
    v: "d",
    id: "d",
    nombre: "D · Radar",
    p: "Un founder al centro y candidatos alrededor. El radar encuentra a uno, hay match, se libera el contacto y abajo crece su equipo.",
  },
  {
    v: "constelacion",
    id: "actual",
    nombre: "Actual · Constelación",
    p: "La versión publicada hoy, para comparar.",
  },
];

export function Vista() {
  return (
    <I18nProvider>
      <LiveFoundersProvider>
        <main className="flex-1 overflow-x-clip pb-24">
          <header className="sticky top-0 z-50 border-b border-white/10 bg-tinta/95 text-white backdrop-blur">
            <div className="mx-auto flex max-w-[1280px] items-center gap-4 px-5 py-3 sm:px-8">
              <Logo tono="claro" size={28} />
              <nav className="hidden items-center gap-1 text-[13.5px] font-semibold sm:flex">
                {OPCIONES.map((o) => (
                  <a key={o.id} href={`#${o.id}`} className="rounded-full px-3 py-1.5 text-white/75 transition hover:bg-white/10 hover:text-white">
                    {o.nombre.split(" · ")[0]}
                  </a>
                ))}
              </nav>
              <div className="ml-auto">
                <Idioma />
              </div>
            </div>
          </header>

          {OPCIONES.map((o) => (
            <section key={o.id} id={o.id} className="scroll-mt-16 pt-14 sm:pt-20">
              <div className="mx-auto mb-5 flex max-w-[1280px] flex-col gap-2 px-5 sm:mb-6 sm:px-8">
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-[26px] font-black tracking-tight sm:text-[32px]">{o.nombre}</h2>
                  {o.v === HERO_VARIANTE && (
                    <span className="rounded-full bg-azul px-2.5 py-1 text-[12px] font-semibold text-white">activa en la portada</span>
                  )}
                </div>
                <p className="max-w-[720px] text-[15px] leading-relaxed text-gris-600 sm:text-[16px]">{o.p}</p>
              </div>
              <Hero variante={o.v} nav={false} />
            </section>
          ))}
        </main>
      </LiveFoundersProvider>
    </I18nProvider>
  );
}
