import { Lock, LockOpen, Plus } from "lucide-react";
import { Nudo } from "@/components/brand/Logo";
import { YuntisDeLaMano } from "@/components/brand/Yunti";

export function Equipo() {
  return (
    <section id="match" className="px-2 sm:px-3">
      <div className="puntos-claros relative overflow-hidden rounded-[28px] bg-azul text-white sm:rounded-[36px]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
          <h2 className="titulo max-w-[760px] text-[40px] sm:text-[56px]">Match, contacto y equipo. En ese orden.</h2>
          <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-white/85 sm:text-[18px]">
            Si el sí es mutuo, se libera el contacto y nace un equipo. Cada match nuevo lo hace crecer, hasta 5.
          </p>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1fr_1.35fr]">
            {/* 1. match */}
            <article className="rounded-[26px] bg-white p-6 text-tinta shadow-float">
              <span className="font-mono text-[12px] text-azul">01 · match mutuo</span>
              <div className="my-7 flex items-center justify-center">
                <span className="grid size-16 place-items-center rounded-full bg-azul font-display text-[26px] font-black text-white ring-4 ring-white">
                  C
                </span>
                <span className="z-10 -mx-3 grid size-12 place-items-center rounded-full bg-tinta ring-4 ring-white">
                  <Nudo size={30} fondo="var(--tinta)" />
                </span>
                <span className="grid size-16 place-items-center rounded-full bg-tinta font-display text-[26px] font-black text-white ring-4 ring-white">
                  B
                </span>
              </div>
              <h3 className="font-display text-[22px] font-black tracking-tight">Catalina y Benjamín</h3>
              <p className="mt-1.5 text-[15px] leading-snug text-gris-600">
                Los dos dijeron que sí. Ninguno vio el like del otro antes.
              </p>
            </article>

            {/* 2. contacto */}
            <article className="rounded-[26px] bg-white p-6 text-tinta shadow-float">
              <span className="font-mono text-[12px] text-azul">02 · contacto liberado</span>
              <div className="my-7 space-y-2.5 font-mono text-[13px]">
                <div className="flex items-center gap-2.5 rounded-xl bg-gris-100 px-3 py-2.5 text-gris-400">
                  <Lock className="size-4 shrink-0" strokeWidth={2.4} />
                  <span className="select-none blur-[3px]">linkedin.com/in/xxxxxxxx</span>
                  <span className="ml-auto shrink-0 font-sans text-[11px] text-gris-600">sin match</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-azul-50 px-3 py-2.5 text-azul-700 ring-1 ring-azul/20">
                  <LockOpen className="size-4 shrink-0" strokeWidth={2.4} />
                  <span className="truncate">linkedin.com/in/benjamin</span>
                  <span className="ml-auto shrink-0 font-sans text-[11px] font-semibold text-azul">con match</span>
                </div>
              </div>
              <h3 className="font-display text-[22px] font-black tracking-tight">Lo libera la base</h3>
              <p className="mt-1.5 text-[15px] leading-snug text-gris-600">
                Sin match, la consulta vuelve vacía. No hay botón que lo salte.
              </p>
            </article>

            {/* 3. equipo */}
            <article className="relative overflow-hidden rounded-[26px] bg-tinta p-6 shadow-float">
              <span className="font-mono text-[12px] text-azul-300">03 · equipo de 2 a 5</span>
              <div className="mt-6 flex items-end justify-center gap-2">
                <YuntisDeLaMano tonos={["azul", "noche", "hielo", "cielo"]} size={74} />
                <span className="mb-4 ml-2 grid size-14 shrink-0 place-items-center rounded-full border-2 border-dashed border-white/35 text-white/60">
                  <Plus className="size-5" strokeWidth={2.6} />
                </span>
              </div>
              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-[22px] font-black tracking-tight">Equipo de Catalina y Benjamín</h3>
                  <p className="mt-1.5 text-[15px] leading-snug text-white/70">
                    Tech, Comercial, Producto y Diseño. Queda un cupo.
                  </p>
                </div>
                <span className="shrink-0 font-display text-[40px] font-black leading-none">
                  4<span className="text-white/40">/5</span>
                </span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
