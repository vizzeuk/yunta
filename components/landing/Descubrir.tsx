import { Mazo } from "./Mazo";

export function Descubrir() {
  return (
    <section id="mazo" className="puntos border-y border-gris-200 bg-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div className="lg:order-2">
          <h2 className="titulo text-[40px] sm:text-[56px]">Desliza. La IA te dice por qué sí y dónde van a chocar.</h2>
          <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-gris-600 sm:text-[18px]">
            Ves founders que buscan lo que tú tienes y tienen lo que te falta. A la derecha si te interesa, a la
            izquierda si no. Nadie sabe a quién le diste like.
          </p>
          <ul className="mt-8 grid max-w-[460px] gap-3 text-[15px]">
            {[
              ["Filtrado por el perfil que buscas", "Si te falta alguien comercial, ves primero a quien vende."],
              ["Lo bueno y lo difícil", "Cada tarjeta dice por qué calzan y en qué no se van a poner de acuerdo."],
              ["El like es privado", "Solo se muestra si es mutuo. Lo garantiza la base de datos."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-azul" />
                <span>
                  <b className="font-semibold text-tinta">{t}.</b> <span className="text-gris-600">{d}</span>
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
