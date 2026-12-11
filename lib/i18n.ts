"use client";

// Idioma de la portada: ES (por defecto) ⇄ EN. Diccionario plano + contexto cliente,
// guardado en localStorage. Los textos que vienen de la base (feed) quedan en español.

import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from "react";
import type { Evento, Rol } from "./fixture";

export type Lang = "es" | "en";

const es = {
  rol: { tecnico: "Tech", comercial: "Comercial", producto: "Producto", diseno: "Diseño" } as Record<Rol, string>,
  nav: { como: "Cómo funciona", equipos: "Equipos", feed: "Avisos", cta: "Crea tu ficha" },
  hero: {
    t1: "La idea puede cambiar.",
    t2: "Tu yunta, no.",
    sub: "Responde unas preguntas y la IA arma tu ficha de founder en 30 segundos. Desliza, y si los dos dicen que sí, se libera el contacto. Equipos de 2 a 5.",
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
    t: "Tu ficha de founder, construida con IA en 30 segundos.",
    p: "Respondes unas preguntas de un toque y la IA arma quién eres: superpoderes, estilo, lo que buscas y dónde podrías chocar.",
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
    t: "Si los dos dicen que sí, se libera el contacto.",
    p: "Desliza founders que tienen lo que te falta. La IA te dice por qué podrían construir juntos y dónde van a chocar. Nadie ve tus likes.",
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
    matchP: "Los dos dijeron que sí. Su contacto ya es tuyo:",
  },
  equipo: {
    t: "De 2 a 5: arma tu equipo.",
    p: "Tu primer match crea el equipo. Cada match nuevo lo hace crecer, hasta 5, y siempre sabes qué perfil falta.",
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
    t: "No te pierdas ninguna convocatoria con tu equipo.",
    p: "Cuando un fondo, una aceleradora o una hackathon calza con tu equipo, les llega un aviso a todos, con por qué les sirve y cuándo cierra.",
    aviso: (titulo: string, org: string) => `${titulo}${org ? ` (${org})` : ""} calza con tu equipo`,
    para: "Para",
    equipo: "Equipo de Catalina y Benjamín",
    cuando: ["ahora", "hace 2 h", "ayer", "hace 2 días"],
    recibieron: "Les llegó a los 4",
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
  como: {
    t: "Mira cómo funciona",
    p: "Del primer toque al primer equipo, en menos de un minuto.",
    pasos: [
      ["Responde unas preguntas", "Tu rol, cómo trabajas y qué buscas. Un toque cada una."],
      ["La IA arma tu ficha", "Superpoderes, estilo y posibles fricciones, en segundos."],
      ["Desliza", "Por qué podrían construir juntos y dónde van a chocar."],
      ["Match y equipo", "Si los dos dicen que sí, se libera el contacto y nace tu equipo."],
    ],
    pregunta: (n: number) => `Pregunta ${n} de 3`,
    qs: [
      ["Tu rol", ["Tech", "Comercial", "Producto", "Diseño"]],
      ["¿Cómo trabajas?", ["Lanzar rápido", "Planificar", "Depende"]],
      ["¿Qué buscas?", ["Cofounder", "Equipo para una hackathon", "Sumarme a un equipo"]],
    ] as [string, string[]][],
    frase: "Tu frase",
    fraseAyuda: "Qué buscas y por qué",
    fraseTxt: "Quiero llevar IA a clínicas y me falta alguien que venda.",
    listo: "Armar mi ficha",
    armando: "La IA está armando tu ficha…",
    pasosIA: ["Leyendo tus respuestas", "Buscando tus superpoderes", "Pensando en posibles fricciones"],
    fichaLista: "Tu ficha está lista",
    chips: ["Prototipa rápido", "IA aplicada a salud", "Ya emprendió"],
    porQue: "Por qué podrían construir juntos",
    porQueTxt: "Tú construyes y él ya le vende a pymes.",
    meInteresa: "Me interesa",
    match: "¡Es un match!",
    contacto: "Contacto liberado",
    equipo: "Equipo 2 de 5",
    falta: "Falta: Producto y Diseño",
  },
  // Componente del hero (opciones A-D): una historia a la vez, con datos reales.
  historia: {
    match: "¡Match!",
    dijoSi: "dijo que sí",
    contacto: "Contacto liberado",
    soloEllos: "solo lo ven ellos dos",
    conEquipo: "lo ve todo el equipo",
    oculto: "Se libera si los dos dicen que sí",
    equipoDe: (a: string, b: string) => `Equipo de ${a} y ${b}`,
    elEquipoDe: (a: string, b: string) => `el equipo de ${a} y ${b}`,
    sinEquipo: "Todavía sin equipo",
    yaTenian: "Cada uno ya tenía equipo",
    nace: "Nació el equipo",
    completo: "Equipo completo",
    falta: (r: string) => `Falta ${r}`,
    quedan: (n: number) => (n === 1 ? "Queda 1 cupo" : `Quedan ${n} cupos`),
    busca: (r: string) => `Busca ${r}`,
    buscando: "Buscando su yunta",
    seSumo: (a: string) => `${a} hizo match y se sumó`,
    nacio: (a: string, b: string) => `${a} y ${b} hicieron match y nació el equipo`,
    deCinco: (n: number) => `${n} de 5`,
    ahora: "ahora",
    hace: (s: number) => `hace ${s} s`,
    dias: (d: number): string => (d === 1 ? "día" : "días"),
    avisos: {
      matchT: (a: string, b: string) => `${a} y ${b} hicieron match`,
      matchP: "Los dos dijeron que sí · se liberó el contacto",
      naceT: (a: string, b: string) => `Nació el equipo de ${a} y ${b}`,
      sumaT: (a: string, e: string) => `${a} se sumó al equipo de ${e}`,
      llenoT: (e: string) => `El equipo de ${e} está completo`,
      equipoP: (n: number, resto: string) => `${n} de 5 · ${resto}`,
      feedP: (e: string) => `Calza con el equipo de ${e}`,
    },
  },
  cierre: {
    t: "Tu yunta puede estar a un swipe.",
    p: "30 segundos, sin registro. Solo se muestra tu primer nombre y tu rol.",
    hecho: "Hecho en Santiago en 90 minutos, para el Supabase Builder Day · 10 dic 2026",
    codigo: "Código en GitHub",
  },
  // Contenido de muestra (ficha y mazo). En español sale del fixture.
  demo: null as null | {
    ficha: { resumen: string; superpoderes: string[]; estilo: string; busca: string; alertas: string[]; frase: string };
    frases: Record<string, string>;
    insights: Record<string, { por_que: string; choque: string }>;
    feed: Record<string, string>;
  },
};

type Dict = typeof es;

const en: Dict = {
  rol: { tecnico: "Tech", comercial: "Business", producto: "Product", diseno: "Design" },
  nav: { como: "How it works", equipos: "Teams", feed: "Alerts", cta: "Create your card" },
  hero: {
    t1: "The idea can change.",
    t2: "Your yunta won’t.",
    sub: "Answer a few questions and AI builds your founder card in 30 seconds. Swipe, and if you both say yes, the contact unlocks. Teams of 2 to 5.",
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
    t: "Your founder card, built by AI in 30 seconds.",
    p: "Answer a few one-tap questions and AI figures out who you are: superpowers, style, what you’re after and where you might clash.",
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
    t: "If you both say yes, the contact unlocks.",
    p: "Swipe through founders who have what you’re missing. AI tells you why you could build together and where you’ll clash. Nobody sees your likes.",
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
    matchP: "You both said yes. Their contact is yours:",
  },
  equipo: {
    t: "From 2 to 5: build your team.",
    p: "Your first match starts the team. Every new match grows it, up to 5, and you always know which role is missing.",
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
    t: "Never miss a call with your team.",
    p: "When a grant, an accelerator or a hackathon fits your team, everyone gets an alert with why it’s useful and when it closes.",
    aviso: (titulo, org) => `${titulo}${org ? ` (${org})` : ""} fits your team`,
    para: "To",
    equipo: "Catalina & Benjamín’s team",
    cuando: ["now", "2 h ago", "yesterday", "2 days ago"],
    recibieron: "Sent to all 4",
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
  como: {
    t: "See how it works",
    p: "From the first tap to your first team, in under a minute.",
    pasos: [
      ["Answer a few questions", "Your role, how you work and what you’re after. One tap each."],
      ["AI builds your card", "Superpowers, style and possible friction, in seconds."],
      ["Swipe", "Why you could build together and where you’ll clash."],
      ["Match and team", "If you both say yes, the contact unlocks and your team is born."],
    ],
    pregunta: (n) => `Question ${n} of 3`,
    qs: [
      ["Your role", ["Tech", "Business", "Product", "Design"]],
      ["How do you work?", ["Ship fast", "Plan ahead", "It depends"]],
      ["What are you after?", ["A cofounder", "A hackathon team", "Joining a team"]],
    ],
    frase: "Your sentence",
    fraseAyuda: "What you want and why",
    fraseTxt: "I want to bring AI to clinics and I need someone who can sell.",
    listo: "Build my card",
    armando: "AI is building your card…",
    pasosIA: ["Reading your answers", "Finding your superpowers", "Thinking about possible friction"],
    fichaLista: "Your card is ready",
    chips: ["Prototypes fast", "AI for health", "Has founded before"],
    porQue: "Why you could build together",
    porQueTxt: "You build and he already sells to SMBs.",
    meInteresa: "Interested",
    match: "It’s a match!",
    contacto: "Contact unlocked",
    equipo: "Team 2 of 5",
    falta: "Missing: Product and Design",
  },
  historia: {
    match: "It’s a match!",
    dijoSi: "said yes",
    contacto: "Contact unlocked",
    soloEllos: "only the two of them see it",
    conEquipo: "the whole team sees it",
    oculto: "Unlocks if both say yes",
    equipoDe: (a, b) => `${a} & ${b}’s team`,
    elEquipoDe: (a, b) => `${a} & ${b}’s team`,
    sinEquipo: "No team yet",
    yaTenian: "Both already had a team",
    nace: "A team is born",
    completo: "Team complete",
    falta: (r) => `Missing ${r}`,
    quedan: (n) => (n === 1 ? "1 spot left" : `${n} spots left`),
    busca: (r) => `Looking for ${r}`,
    buscando: "Looking for their yunta",
    seSumo: (a) => `${a} matched and joined`,
    nacio: (a, b) => `${a} and ${b} matched and started a team`,
    deCinco: (n) => `${n} of 5`,
    ahora: "now",
    hace: (s) => `${s}s ago`,
    dias: (d) => (d === 1 ? "day" : "days"),
    avisos: {
      matchT: (a, b) => `${a} and ${b} matched`,
      matchP: "Both said yes · contact unlocked",
      naceT: (a, b) => `${a} and ${b} started a team`,
      sumaT: (a, e) => `${a} joined ${e}’s team`,
      llenoT: (e) => `${e}’s team is complete`,
      equipoP: (n, resto) => `${n} of 5 · ${resto}`,
      feedP: (e) => `Fits ${e}’s team`,
    },
  },
  cierre: {
    t: "Your yunta could be one swipe away.",
    p: "30 seconds, no sign-up. Only your first name and role are shown.",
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
    feed: {
      i1: "There are 3 of you already: the fastest way to test whether you work well together.",
      i2: "They want a team with technical and business profiles: Catalina and Benjamín fit exactly.",
      i3: "Your clinics pilot is exactly what it funds: validating with real customers.",
      i4: "Doctors and clinic buyers attend: your first 10 interviews, in one night.",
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
