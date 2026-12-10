import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Yunti } from "@/components/brand/Yunti";
import { Constelacion } from "./Constelacion";

export function Hero() {
  return (
    <section className="px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="puntos-claros relative overflow-hidden rounded-[28px] bg-azul text-white sm:rounded-[36px]">
        {/* luz suave de la marca detrás del producto */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-10 hidden size-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.22),transparent)] lg:block"
        />

        <nav className="relative z-10 mx-auto flex max-w-[1280px] items-center justify-between px-5 py-5 sm:px-8">
          <Logo tono="claro" size={34} />
          <div className="flex items-center gap-6 text-[14px] font-medium text-white/85">
            <a href="#ficha" className="hidden hover:text-white md:block">Cómo funciona</a>
            <a href="#feed" className="hidden hover:text-white md:block">Feed</a>
            <a href="#base" className="hidden hover:text-white md:block">La base</a>
            <Link
              href="/empezar"
              className="rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-azul shadow-sm transition hover:bg-azul-50"
            >
              Crea tu ficha
            </Link>
          </div>
        </nav>

        <div className="relative z-10 mx-auto grid max-w-[1280px] gap-10 px-5 pb-8 pt-6 sm:px-8 lg:grid-cols-[1fr_1.12fr] lg:items-center lg:gap-14 lg:pb-16 lg:pt-10">
          <div className="min-w-0 max-w-[560px]">
            <h1 className="titulo text-[50px] sm:text-[68px] lg:text-[80px]">
              La idea puede cambiar. <span className="text-[#cddcff]">Tu yunta, no.</span>
            </h1>
            <p className="mt-6 max-w-[470px] text-[17px] leading-relaxed text-white/85 sm:text-[19px]">
              Cuéntanos quién eres en 60 segundos. La IA arma tu ficha de founder, te muestra con quién
              podrías construir y, si el sí es mutuo, se libera el contacto. Equipos de 2 a 5.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/empezar"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[16px] font-bold text-azul shadow-[0_10px_30px_-10px_rgb(0_0_0/0.45)] transition hover:-translate-y-0.5"
              >
                Crea tu ficha
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" strokeWidth={2.6} />
              </Link>
              <a
                href="#mazo"
                className="rounded-full px-5 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/35 transition hover:bg-white/10"
              >
                Ver cómo es un match
              </a>
            </div>
            <p className="mt-5 text-[13px] text-white/70">Sin registro · Solo se muestra tu primer nombre y tu rol</p>
          </div>

          <div className="relative mt-8 min-w-0 lg:mt-0">
            <div className="pointer-events-none absolute -top-[74px] right-3 lg:hidden">
              <Yunti pose="saluda" size={74} />
            </div>
            <Constelacion />
            <div className="pointer-events-none absolute -left-[118px] bottom-[-18px] hidden lg:block xl:-left-[138px]">
              <Yunti pose="saluda" size={132} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
