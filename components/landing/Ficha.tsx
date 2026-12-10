import { Check, TriangleAlert } from "lucide-react";
import { Yunti } from "@/components/brand/Yunti";
import { ROL_LABEL, founderCards, profiles } from "@/lib/fixture";

const yo = profiles.find((p) => p.id === "f01")!;
const ficha = founderCards.find((c) => c.profile_id === "f01")!;

export function Ficha() {
  return (
    <section id="ficha" className="relative mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="titulo text-[40px] sm:text-[56px]">Tu ficha de founder, en 60 segundos.</h2>
          <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-gris-600 sm:text-[18px]">
            Siete preguntas de un toque y una frase. La IA lee cómo trabajas y lo dice con respeto, incluso dónde
            podrías chocar con otros.
          </p>

          {/* así se ve una pregunta de un toque */}
          <div className="mt-8 max-w-[440px] rounded-[22px] bg-white p-5 shadow-card ring-1 ring-black/5">
            <div className="flex items-center justify-between text-[12px] font-medium text-gris-600">
              <span>Pregunta 5 de 7</span>
              <span className="flex gap-1">
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <span key={n} className={`h-1.5 w-4 rounded-full ${n <= 5 ? "bg-azul" : "bg-gris-200"}`} />
                ))}
              </span>
            </div>
            <p className="mt-3 font-display text-[20px] font-extrabold tracking-tight">¿Cómo trabajas?</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-[14px] font-semibold">
              <span className="flex items-center justify-center gap-1.5 rounded-2xl bg-azul px-3 py-3 text-white">
                <Check className="size-4" strokeWidth={3} /> Lanzar rápido
              </span>
              <span className="grid place-items-center rounded-2xl bg-gris-100 px-3 py-3 text-gris-700">Planificar</span>
              <span className="grid place-items-center rounded-2xl bg-gris-100 px-3 py-3 text-gris-700">Depende</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -right-2 -top-[92px] z-10 sm:-right-6 sm:-top-[118px]">
            <Yunti pose="piensa" size={110} className="sm:hidden" />
            <Yunti pose="piensa" size={140} className="hidden sm:block" />
          </div>
          <article className="relative rounded-[28px] bg-white p-6 shadow-float ring-1 ring-black/5 sm:p-8">
            <header className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-2xl bg-azul font-display text-[26px] font-black text-white">
                {yo.nombre[0]}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-[26px] font-black tracking-tight">{yo.nombre}</h3>
                <p className="text-[14px] text-gris-600">
                  {ROL_LABEL[yo.rol]} · Full-time · Ya emprendió una vez
                </p>
              </div>
            </header>

            <p className="mt-6 text-[18px] leading-relaxed text-tinta sm:text-[20px]">{ficha.resumen}</p>

            <div className="mt-6">
              <h4 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gris-600">Superpoderes</h4>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {ficha.superpoderes.map((s) => (
                  <li key={s} className="rounded-xl bg-azul-50 px-3 py-1.5 text-[14px] font-semibold text-azul-700 ring-1 ring-azul/15">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gris-600">Estilo</dt>
                <dd className="mt-1.5 text-[15px] leading-snug">{ficha.estilo}</dd>
              </div>
              <div>
                <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gris-600">Busca</dt>
                <dd className="mt-1.5 text-[15px] leading-snug">{ficha.busca}</dd>
              </div>
            </dl>

            <div className="mt-6 rounded-2xl bg-gris-100 p-4">
              <h4 className="flex items-center gap-2 text-[13px] font-bold text-tinta">
                <TriangleAlert className="size-4 text-gris-700" strokeWidth={2.4} />
                Posibles fricciones
              </h4>
              <ul className="mt-2 space-y-1.5 text-[14px] leading-snug text-gris-700">
                {ficha.alertas.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <footer className="mt-5 flex items-center justify-between gap-3 border-t border-gris-200 pt-4 text-[12.5px] text-gris-600">
              <span className="italic">“{yo.frase}”</span>
              <span className="shrink-0 font-mono text-[11px] text-azul">lectura de la IA</span>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
