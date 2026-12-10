import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Yunti } from "@/components/brand/Yunti";

export function Cierre() {
  return (
    <>
      <section className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="puntos-claros relative overflow-hidden rounded-[32px] bg-azul px-6 py-14 text-white sm:px-14 sm:py-16">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <h2 className="titulo max-w-[620px] text-[42px] sm:text-[64px]">Tu yunta puede estar a un swipe.</h2>
              <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-white/85 sm:text-[18px]">
                60 segundos, sin registro. Solo se muestra tu primer nombre y tu rol.
              </p>
              <Link
                href="/empezar"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[17px] font-bold text-azul shadow-[0_10px_30px_-10px_rgb(0_0_0/0.45)] transition hover:-translate-y-0.5"
              >
                Crea tu ficha
                <ArrowRight className="size-5 transition group-hover:translate-x-0.5" strokeWidth={2.6} />
              </Link>
            </div>
            <div className="flex justify-center md:pr-6">
              <Yunti pose="celebra" size={210} />
            </div>
          </div>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 pb-12 text-[13.5px] text-gris-600 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Logo size={28} />
        <p>Hecho en Santiago en 90 minutos, para el Supabase Builder Day · 10 dic 2026</p>
        <a href="https://github.com/vizzeuk/yunta" className="font-semibold text-tinta hover:text-azul">
          Código en GitHub
        </a>
      </footer>
    </>
  );
}
