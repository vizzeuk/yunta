"use client";

// Opción C · Avisos. Los eventos reales llegan como notificaciones del teléfono, una a la vez:
// match y contacto, el equipo que nace o crece, y la convocatoria que le calza a ese equipo.
// La pajarita de papel trae cada aviso.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { CalendarClock } from "lucide-react";
import { LogoIcono, Nudo } from "@/components/brand/Logo";
import { Yunti } from "@/components/brand/Yunti";
import { HOY, feed, type FeedVista } from "@/lib/fixture";
import { useI18n } from "@/lib/i18n";
import {
  Avatar,
  EnVivo,
  Simulado,
  hash,
  rolesFaltantes,
  useHistorial,
  useLista,
  type Historia,
} from "./comun";

type Aviso = { id: string; tipo: "match" | "nace" | "suma" | "lleno" | "feed"; h: Historia; f?: FeedVista };

// Convocatorias reales del feed (las que más importan primero).
const CONVOCATORIAS = ["i3", "i2", "i4"].map((id) => feed.find((f) => f.id === id)!).filter(Boolean);

/** De la más antigua a la más nueva: match → equipo → convocatoria que le calza. */
function avisosDe(historias: Historia[]): Aviso[] {
  const out: Aviso[] = [];
  for (const h of [...historias].reverse()) {
    out.push({ id: `${h.id}:m`, tipo: "match", h });
    if (h.n === null) continue;
    out.push({ id: `${h.id}:t`, tipo: h.nace ? "nace" : h.n >= 5 ? "lleno" : "suma", h });
    if (h.nace || h.n >= 3) out.push({ id: `${h.id}:f`, tipo: "feed", h, f: CONVOCATORIAS[hash(h.id) % CONVOCATORIAS.length] });
  }
  return out;
}

type Fila = { a: Aviso; k: number };
const VISIBLES = 3;
const MS = 2600;

export function OpcionC() {
  const { historias, fuente } = useHistorial(6);
  return (
    <MotionConfig reducedMotion="user">
      <Pila key={fuente} avisos={avisosDe(historias)} />
    </MotionConfig>
  );
}

function Pila({ avisos }: { avisos: Aviso[] }) {
  const reducido = !!useReducedMotion();
  const [filas, setFilas] = useState<Fila[]>(() =>
    avisos.slice(-VISIBLES).reverse().map((a, i) => ({ a, k: -1 - i })),
  );
  const ref = useRef(avisos);
  const vistos = useRef(new Set(avisos.map((a) => a.id)));
  useEffect(() => {
    ref.current = avisos;
  });

  useEffect(() => {
    let k = 0;
    const id = setInterval(
      () => {
        const lista = ref.current;
        if (!lista.length) return;
        setFilas((prev) => {
          const arriba = prev[0]?.a.id;
          // primero lo que no se ha mostrado (lo que llegó por Realtime); si no, en ciclo
          let sig = lista.find((a) => !vistos.current.has(a.id));
          if (!sig) {
            const i = lista.findIndex((a) => a.id === arriba);
            sig = lista[(i + 1) % lista.length];
          }
          vistos.current.add(sig.id);
          return [{ a: sig, k: k++ }, ...prev.filter((f) => f.a.id !== sig!.id)].slice(0, VISIBLES);
        });
      },
      reducido ? MS * 2 : MS,
    );
    return () => clearInterval(id);
  }, [reducido]);

  return (
    <div className="relative">
      <EnVivo claro className="mb-4 pl-1 pr-24 sm:pr-32" />
      <div className="relative">
        {/* la pajarita que trae los avisos */}
        <div className="pointer-events-none absolute -top-[58px] right-2 z-20 sm:-top-[78px] sm:right-6">
          <motion.div
            key={filas[0]?.k}
            initial={{ y: -10, rotate: -6 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
          >
            <Yunti pose="saluda" size={74} className="sm:hidden" />
            <Yunti pose="saluda" size={96} className="hidden sm:block" />
          </motion.div>
        </div>
        <ul className="relative flex flex-col gap-3">
          <AnimatePresence initial={false} mode="popLayout">
            {filas.map((f, i) => (
              <motion.li
                key={f.k}
                layout
                initial={{ opacity: 0, y: -36, scale: 0.96 }}
                animate={{ opacity: i === 2 ? 0.88 : 1, y: 0, scale: i === 0 ? 1 : i === 1 ? 0.97 : 0.94 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                style={{ transformOrigin: "top center" }}
              >
                <Tarjeta aviso={f.a} arriba={i === 0} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

function Tarjeta({ aviso, arriba }: { aviso: Aviso; arriba: boolean }) {
  const { t } = useI18n();
  const lista = useLista();
  const { h } = aviso;
  const A = t.historia.avisos;
  const equipo = h.fundadores ? `${h.fundadores[0]}${t.evento.y}${h.fundadores[1]}` : `${h.a.nombre}${t.evento.y}${h.b.nombre}`;
  const falta = rolesFaltantes(h.miembros);
  const resto = (h.n ?? 0) >= 5 ? t.historia.completo : falta.length ? t.historia.falta(lista(falta)) : t.historia.quedan(5 - (h.n ?? 0));

  let titulo = "";
  let cuerpo = "";
  if (aviso.tipo === "match") {
    titulo = A.matchT(h.a.nombre, h.b.nombre);
    cuerpo = A.matchP;
  } else if (aviso.tipo === "nace") {
    titulo = A.naceT(h.a.nombre, h.b.nombre);
    cuerpo = A.equipoP(2, resto);
  } else if (aviso.tipo === "suma") {
    titulo = A.sumaT(h.b.nombre, equipo);
    cuerpo = A.equipoP(h.n ?? 0, resto);
  } else if (aviso.tipo === "lleno") {
    titulo = A.llenoT(equipo);
    cuerpo = A.equipoP(5, t.historia.seSumo(h.b.nombre));
  } else if (aviso.f) {
    const org = aviso.f.organizacion;
    titulo = org && !aviso.f.titulo.includes(org) ? `${aviso.f.titulo} · ${org}` : aviso.f.titulo;
    cuerpo = A.feedP(equipo);
  }

  return (
    <article
      className={`flex items-center gap-3.5 rounded-[26px] bg-white p-4 text-tinta ring-1 ring-black/5 sm:gap-4 sm:p-5 ${
        arriba ? "shadow-float" : "shadow-card"
      }`}
    >
      <span className="shrink-0 sm:hidden">
        <LogoIcono size={44} />
      </span>
      <span className="hidden shrink-0 sm:block">
        <LogoIcono size={52} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-[12px] text-gris-600 sm:text-[12.5px]">
          <span className="font-semibold uppercase tracking-wide">Yunta</span>
          {h.simulado && <Simulado />}
          <span className="ml-auto shrink-0">{arriba ? t.historia.ahora : ""}</span>
        </div>
        <p className="mt-0.5 line-clamp-2 text-[15px] font-bold leading-snug sm:text-[17.5px]">{titulo}</p>
        <p className="mt-0.5 line-clamp-2 text-[13.5px] leading-snug text-gris-600 sm:truncate sm:text-[15px]">{cuerpo}</p>
      </div>
      <Adjunto aviso={aviso} />
    </article>
  );
}

/** La miniatura a la derecha, como en los avisos con imagen. */
function Adjunto({ aviso }: { aviso: Aviso }) {
  const { t } = useI18n();
  const { h } = aviso;
  const caja = "hidden size-[60px] shrink-0 place-items-center rounded-2xl min-[420px]:grid sm:size-[72px]";
  if (aviso.tipo === "match")
    return (
      <span className={`${caja} bg-azul-50`}>
        <span className="flex items-center">
          <Avatar p={h.a} size={28} borde="#f1f5ff" />
          <span className="z-10 -mx-1.5 grid size-5 place-items-center rounded-full bg-azul ring-2 ring-azul-50">
            <Nudo size={14} />
          </span>
          <Avatar p={h.b} size={28} borde="#f1f5ff" />
        </span>
      </span>
    );
  if (aviso.tipo === "feed" && aviso.f) {
    const d = aviso.f.fecha_cierre ? Math.round((Date.parse(aviso.f.fecha_cierre) - Date.parse(HOY)) / 86_400_000) : null;
    return (
      <span className={`${caja} bg-tinta text-white`}>
        <span className="flex flex-col items-center leading-none">
          <CalendarClock className="mb-1 size-4 text-azul-300" strokeWidth={2.4} />
          <span className="font-display text-[20px] font-black">{d ?? "—"}</span>
          <span className="text-[10px] text-white/60">{t.historia.dias(d ?? 0)}</span>
        </span>
      </span>
    );
  }
  const n = aviso.tipo === "nace" ? 2 : (h.n ?? 0);
  return (
    <span className={`${caja} bg-azul text-white`}>
      <span className="flex flex-col items-center leading-none">
        <span className="font-display text-[22px] font-black">
          {n}
          <span className="text-white/50">/5</span>
        </span>
        <span className="mt-1.5 flex gap-[3px]">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`size-[6px] rounded-full ${i < n ? "bg-white" : "bg-white/30"}`} />
          ))}
        </span>
      </span>
    </span>
  );
}
