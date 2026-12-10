import { ArrowUpRight, CalendarDays, Code2, Landmark, Megaphone, Newspaper, Rocket } from "lucide-react";
import { HOY, feed, type FeedItem } from "@/lib/fixture";

const TIPO: Record<FeedItem["tipo"], { label: string; Icon: typeof Rocket }> = {
  convocatoria: { label: "Convocatoria", Icon: Megaphone },
  fondo: { label: "Fondo", Icon: Landmark },
  evento: { label: "Evento", Icon: CalendarDays },
  hackathon: { label: "Hackathon", Icon: Code2 },
  noticia: { label: "Noticia", Icon: Newspaper },
};

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function dias(fecha: string) {
  return Math.round((Date.parse(fecha) - Date.parse(HOY)) / 86_400_000);
}

function Cierre({ fecha }: { fecha: string | null }) {
  if (!fecha) return null;
  const d = dias(fecha);
  const [, m, dd] = fecha.split("-");
  if (d < 14) {
    return (
      <span className="rounded-full bg-azul px-2.5 py-1 text-[12px] font-bold text-white">
        {d <= 0 ? "Cierra hoy" : `Cierra en ${d} días`}
      </span>
    );
  }
  return (
    <span className="rounded-full bg-gris-100 px-2.5 py-1 text-[12px] font-semibold text-gris-700">
      Cierra el {Number(dd)} {MESES[Number(m) - 1]}
    </span>
  );
}

export function Feed() {
  const items = [...feed].sort((a, b) => dias(a.fecha_cierre ?? "2099-01-01") - dias(b.fecha_cierre ?? "2099-01-01"));
  return (
    <section id="feed" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="titulo max-w-[640px] text-[40px] sm:text-[56px]">
            Convocatorias, fondos y hackatones que calzan contigo.
          </h2>
          <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-gris-600 sm:text-[18px]">
            Cada ítem dice por qué te sirve, según tu ficha y tu equipo. Lo que cierra en menos de 14 días va arriba.
          </p>
        </div>
        <ul className="flex flex-wrap gap-2 text-[13.5px] font-semibold">
          {["Todo", "Convocatorias", "Fondos", "Eventos", "Hackatones"].map((f, i) => (
            <li
              key={f}
              className={`rounded-full px-3.5 py-2 ${i === 0 ? "bg-tinta text-white" : "bg-white text-gris-700 ring-1 ring-gris-200"}`}
            >
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {items.map((it) => {
          const { label, Icon } = TIPO[it.tipo];
          return (
            <article
              key={it.id}
              className="group flex flex-col rounded-[26px] bg-white p-6 shadow-card ring-1 ring-black/5 transition hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[13px] font-semibold text-gris-600">
                  <span className="grid size-8 place-items-center rounded-xl bg-azul-50 text-azul">
                    <Icon className="size-4" strokeWidth={2.4} />
                  </span>
                  {label} · {it.organizacion}
                </span>
                <Cierre fecha={it.fecha_cierre} />
              </div>
              <h3 className="mt-4 font-display text-[23px] font-black leading-tight tracking-tight">{it.titulo}</h3>
              <p className="mt-1.5 text-[15px] leading-snug text-gris-600">{it.resumen}</p>
              <p className="mt-4 rounded-2xl bg-azul-50 px-4 py-3 text-[14.5px] leading-snug text-tinta ring-1 ring-azul/10">
                <b className="font-bold text-azul-700">Por qué te sirve:</b> {it.por_que}
              </p>
              <a
                href={it.url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 self-start text-[13.5px] font-semibold text-azul hover:underline"
              >
                Ver detalles <ArrowUpRight className="size-4" strokeWidth={2.4} />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
