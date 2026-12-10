"use client";

// Idioma de la portada: ES (por defecto) ⇄ EN. Diccionario plano + contexto cliente,
// guardado en localStorage. Los textos que vienen de la base (feed) quedan en español.

import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from "react";
import type { Evento, Rol } from "./fixture";

export type Lang = "es" | "en";

const es = {
  rol: { tecnico: "Tech", comercial: "Comercial", producto: "Producto", diseno: "Diseño" } as Record<Rol, string>,
  nav: { como: "Cómo funciona", feed: "Feed", base: "La base", cta: "Crea tu ficha" },
  hero: {
    t1: "La idea puede cambiar.",
    t2: "Tu yunta, no.",
    sub: "Cuéntanos quién eres en 60 segundos. La IA arma tu ficha de founder, te muestra con quién podrías construir y, si el sí es mutuo, se libera el contacto. Equipos de 2 a 5.",
    cta2: "Ver cómo es un match",
    nota: "Sin registro · Solo se muestra tu primer nombre y tu rol",
  },
  vivo: {
    enVivo: "En vivo",
    sub: "· founders armando equipo ahora",
    founders: "founders",
    matches: "matches",
    equipos: "equipos",
    completo: "completo",
    ahora: "ahora",
    simulado: "simulado",
  },
  evento: {
    match: (a: string, b: string) => `${a} y ${b} hicieron match · se liberó el contacto`,
    nace: (a: string, b: string) => `Nació el equipo de ${a} y ${b} · 2 de 5`,
    suma: (a: string, e: string, n: number) => `${a} se sumó al equipo de ${e} · ${n} de 5`,
    ficha: (a: string) => `${a} creó su ficha de founder · busca equipo`,
    y: " y ",
  },
  ficha: {
    t: "Tu ficha de founder, en 60 segundos.",
    p: "Siete preguntas de un toque y una frase. La IA lee cómo trabajas y lo dice con respeto, incluso dónde podrías chocar con otros.",
    pregunta: "Pregunta 5 de 7",
    como: "¿Cómo trabajas?",
    ops: ["Lanzar rápido", "Planificar", "Depende"],
    meta: "Tech · Full-time · Ya emprendió una vez",
    superpoderes: "Superpoderes",
    estilo: "Estilo",
    busca: "Busca",
    fricciones: "Posibles fricciones",
    lectura: "lectura de la IA",
  },
  mazo: {
    t: "Desliza. La IA te dice por qué sí y dónde van a chocar.",
    p: "Ves founders que buscan lo que tú tienes y tienen lo que te falta. A la derecha si te interesa, a la izquierda si no. Nadie sabe a quién le diste like.",
    puntos: [
      ["Filtrado por el perfil que buscas", "Si te falta alguien comercial, ves primero a quien vende."],
      ["Lo bueno y lo difícil", "Cada tarjeta dice por qué calzan y en qué no se van a poner de acuerdo."],
      ["El like es privado", "Solo se muestra si es mutuo. Lo garantiza la base de datos."],
    ],
    ded: { hackathon: "Para una hackathon", part_time: "Part-time", full_time: "Full-time" },
    porQue: "Por qué podrían construir juntos",
    choque: "Dónde van a chocar",
    like: "Me interesa",
    pass: "Paso",
    matchT: "¡Match con Benjamín!",
    matchP: "Los dos dijeron que sí. Se liberó su contacto.",
  },
  equipo: {
    t: "Match, contacto y equipo. En ese orden.",
    p: "Si el sí es mutuo, se libera el contacto y nace un equipo. Cada match nuevo lo hace crecer, hasta 5.",
    k1: "01 · match mutuo",
    h1: "Catalina y Benjamín",
    p1: "Los dos dijeron que sí. Ninguno vio el like del otro antes.",
    k2: "02 · contacto liberado",
    sin: "sin match",
    con: "con match",
    h2: "Lo libera la base",
    p2: "Sin match, la consulta vuelve vacía. No hay botón que lo salte.",
    k3: "03 · equipo de 2 a 5",
    h3: "Equipo de Catalina y Benjamín",
    p3: "Tech, Comercial, Producto y Diseño. Queda un cupo.",
  },
  feed: {
    t: "Convocatorias, fondos y hackatones que calzan contigo.",
    p: "Cada ítem dice por qué te sirve, según tu ficha y tu equipo. Lo que cierra en menos de 14 días va arriba.",
    filtros: ["Todo", "Convocatorias", "Fondos", "Eventos", "Hackatones"],
    tipo: { convocatoria: "Convocatoria", fondo: "Fondo", evento: "Evento", hackathon: "Hackathon", noticia: "Noticia" },
    hoy: "Cierra hoy",
    enDias: (d: number) => `Cierra en ${d} días`,
    el: (d: number, mes: number) =>
      `Cierra el ${d} ${["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"][mes]}`,
    porQue: "Por qué te sirve:",
    ver: "Ver detalles",
  },
  base: {
    sello: "Hecho sobre Supabase",
    t: "Esto lo decide la base de datos.",
    p: "Ni la app ni nosotros: Postgres. Un trigger crea el match y una política RLS protege el contacto. Sin match, la consulta vuelve vacía.",
    aplicada: "aplicada",
    c1: "-- 1. El match lo crea la base, nunca la app",
    c2: "-- like recíproco → match → equipo (máximo 5)",
    c3: "-- 2. El contacto solo existe si hay match o equipo",
    chips: [
      ["Auth anónima", "Entras sin registro"],
      ["Postgres + RLS", "Contacto y equipos"],
      ["Realtime", "Matches en vivo"],
      ["Edge Functions", "La IA de tu ficha"],
    ],
  },
  cierre: {
    t: "Tu yunta puede estar a un swipe.",
    p: "60 segundos, sin registro. Solo se muestra tu primer nombre y tu rol.",
    hecho: "Hecho en Santiago en 90 minutos, para el Supabase Builder Day · 10 dic 2026",
    codigo: "Código en GitHub",
  },
  // Contenido de muestra (ficha y mazo). En español sale del fixture.
  demo: null as null | {
    ficha: { resumen: string; superpoderes: string[]; estilo: string; busca: string; alertas: string[]; frase: string };
    frases: Record<string, string>;
    insights: Record<string, { por_que: string; choque: string }>;
  },
};

type Dict = typeof es;

const en: Dict = {
  rol: { tecnico: "Tech", comercial: "Business", producto: "Product", diseno: "Design" },
  nav: { como: "How it works", feed: "Feed", base: "The database", cta: "Create your card" },
  hero: {
    t1: "The idea can change.",
    t2: "Your yunta won’t.",
    sub: "Tell us who you are in 60 seconds. AI builds your founder card, shows you who you could build with and, when the yes is mutual, unlocks the contact. Teams of 2 to 5.",
    cta2: "See how a match works",
    nota: "No sign-up · Only your first name and role are shown",
  },
  vivo: {
    enVivo: "Live",
    sub: "· founders building teams right now",
    founders: "founders",
    matches: "matches",
    equipos: "teams",
    completo: "full",
    ahora: "now",
    simulado: "simulated",
  },
  evento: {
    match: (a, b) => `${a} and ${b} matched · contact unlocked`,
    nace: (a, b) => `${a} and ${b} started a team · 2 of 5`,
    suma: (a, e, n) => `${a} joined ${e}’s team · ${n} of 5`,
    ficha: (a) => `${a} created a founder card · looking for a team`,
    y: " & ",
  },
  ficha: {
    t: "Your founder card, in 60 seconds.",
    p: "Seven one-tap questions and one sentence. AI reads how you work and says it respectfully, even where you might clash with others.",
    pregunta: "Question 5 of 7",
    como: "How do you work?",
    ops: ["Ship fast", "Plan ahead", "It depends"],
    meta: "Tech · Full-time · Has founded before",
    superpoderes: "Superpowers",
    estilo: "Style",
    busca: "Looking for",
    fricciones: "Possible friction",
    lectura: "AI’s read",
  },
  mazo: {
    t: "Swipe. AI tells you why it works and where you’ll clash.",
    p: "You see founders who look for what you have and have what you’re missing. Right if you’re interested, left if not. Nobody knows who you liked.",
    puntos: [
      ["Filtered by who you need", "Missing a business person? You see the sellers first."],
      ["The good and the hard", "Every card says why you fit and what you won’t agree on."],
      ["Likes are private", "They only show when mutual. The database guarantees it."],
    ],
    ded: { hackathon: "For a hackathon", part_time: "Part-time", full_time: "Full-time" },
    porQue: "Why you could build together",
    choque: "Where you’ll clash",
    like: "Interested",
    pass: "Pass",
    matchT: "It’s a match with Benjamín!",
    matchP: "You both said yes. Contact unlocked.",
  },
  equipo: {
    t: "Match, contact, team. In that order.",
    p: "When the yes is mutual, the contact unlocks and a team is born. Every new match grows it, up to 5.",
    k1: "01 · mutual match",
    h1: "Catalina & Benjamín",
    p1: "Both said yes. Neither saw the other’s like first.",
    k2: "02 · contact unlocked",
    sin: "no match",
    con: "matched",
    h2: "The database unlocks it",
    p2: "Without a match, the query comes back empty. No button can skip it.",
    k3: "03 · team of 2 to 5",
    h3: "Catalina & Benjamín’s team",
    p3: "Tech, Business, Product and Design. One spot left.",
  },
  feed: {
    t: "Calls, grants and hackathons that fit you.",
    p: "Every item says why it’s useful to you, based on your card and your team. Anything closing in under 14 days goes first.",
    filtros: ["All", "Calls", "Grants", "Events", "Hackathons"],
    tipo: { convocatoria: "Call", fondo: "Grant", evento: "Event", hackathon: "Hackathon", noticia: "News" },
    hoy: "Closes today",
    enDias: (d) => `Closes in ${d} days`,
    el: (d, mes) => `Closes ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][mes]} ${d}`,
    porQue: "Why it’s useful:",
    ver: "View details",
  },
  base: {
    sello: "Built on Supabase",
    t: "The database decides this.",
    p: "Not the app, not us: Postgres. A trigger creates the match and an RLS policy guards the contact. Without a match, the query comes back empty.",
    aplicada: "applied",
    c1: "-- 1. The database creates the match, never the app",
    c2: "-- mutual like → match → team (max 5)",
    c3: "-- 2. Contact only exists with a match or a team",
    chips: [
      ["Anonymous auth", "No sign-up needed"],
      ["Postgres + RLS", "Contact and teams"],
      ["Realtime", "Live matches"],
      ["Edge Functions", "The AI behind your card"],
    ],
  },
  cierre: {
    t: "Your yunta could be one swipe away.",
    p: "60 seconds, no sign-up. Only your first name and role are shown.",
    hecho: "Made in Santiago in 90 minutes for Supabase Builder Day · Dec 10, 2026",
    codigo: "Code on GitHub",
  },
  demo: {
    ficha: {
      resumen:
        "Engineer who already launched a product and wants to bring AI to small clinics. Builds fast and learns by talking to users.",
      superpoderes: ["Prototypes in a weekend", "AI applied to health", "Has founded before"],
      estilo: "Ships fast and corrects course with real data.",
      busca: "A business person to open the first 10 clinics, and a designer for the pilot.",
      alertas: [
        "May start building before validating: agree on one week of interviews first.",
        "With a heavy planner, define together what ‘done’ means.",
      ],
      frase: "I want to build AI for clinics and I need someone who knows how to sell.",
    },
    frases: {
      f02: "I sold software to SMBs for five years. Looking for someone to build it with me.",
      f04: "I have a water-metering MVP for farmers. I’m missing the business side.",
      f05: "PM at a healthtech. I want to launch my own thing this summer.",
      f03: "I design interfaces people get on the first try.",
    },
    insights: {
      f02: {
        por_que: "You build and he has already sold software to SMBs: product and first sales are covered from day one.",
        choque: "He thinks in quarters and you think in weeks. Set a 30-day goal that works for both.",
      },
      f04: {
        por_que: "You’re both technical and have shipped before: you’ll understand each other fast in the code.",
        choque: "You’re missing the same piece (business) and he already runs his own climate startup.",
      },
      f05: {
        por_que: "She knows healthtech day to day and you know the tech: the clinics problem is already familiar.",
        choque: "She wants a roadmap and you want to ship. Decide who has the final word on product.",
      },
      f03: {
        por_que: "Your prototype has to feel trustworthy to a doctor, and she designs for instant clarity.",
        choque: "She wants a hackathon team and you want full-time. Start with the hackathon and talk after.",
      },
    },
  },
};

export const DICT: Record<Lang, Dict> = { es, en };

/** Texto del ticker en el idioma actual; si el evento no trae datos, usa su texto original. */
export function textoEvento(e: Evento, t: Dict): string {
  const q = e.quien ?? [];
  const nom = (i: number) => (q[i] ? `${q[i].nombre} (${t.rol[q[i].rol]})` : "");
  if (e.tipo === "match" && q.length === 2) return t.evento.match(nom(0), nom(1));
  if (e.tipo === "ficha" && q[0]) return t.evento.ficha(q[0].nombre);
  if ((e.tipo === "equipo" || e.tipo === "lleno") && q[0]) {
    if (e.nace && q[1]) return t.evento.nace(q[0].nombre, q[1].nombre);
    if (e.equipo?.length) return t.evento.suma(q[0].nombre, e.equipo.join(t.evento.y), e.n ?? 0);
  }
  return e.texto;
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const I18nCtx = createContext<Ctx>({ lang: "es", setLang: () => {}, t: es });
const KEY = "yunta.lang";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const guardado = window.localStorage.getItem(KEY);
    if (guardado === "en" || guardado === "es") setLangState(guardado);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(KEY, l);
  };

  return createElement(I18nCtx.Provider, { value: { lang, setLang, t: DICT[lang] } }, children);
}

export function useI18n() {
  return useContext(I18nCtx);
}
