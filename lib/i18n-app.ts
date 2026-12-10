"use client";

// Textos de la app (/empezar, /descubrir, /equipo) en ES y EN.
// Comparte la preferencia con la portada (localStorage "yunta.lang", ver lib/i18n.ts).
// Los textos que vienen de la base (fichas, feed) quedan en español.

import { useEffect, useState } from "react";

export type LangApp = "es" | "en";
const KEY = "yunta.lang";

const es = {
  nav: { descubrir: "Descubrir", equipo: "Mi equipo", ficha: "Mi ficha" },
  rol: { tecnico: "Técnico", comercial: "Comercial", producto: "Producto", diseno: "Diseño" } as Record<string, string>,
  ded: { hackathon: "Para una hackathon", part_time: "Part-time", full_time: "Full-time" } as Record<string, string>,
  exp: {
    nunca: "Primera vez emprendiendo",
    una: "Ya emprendió una vez",
    varias: "Ha emprendido varias veces",
    ahora: "Tiene una startup ahora",
  } as Record<string, string>,
  interes: { ia: "IA", fintech: "Fintech", salud: "Salud", educacion: "Educación", clima: "Clima", otro: "Otro" } as Record<string, string>,
  comun: {
    entrando: "Entrando a Yunta…",
    errorSesion: "No pudimos abrir tu sesión. Revisa tu conexión e intenta de nuevo.",
    reintentar: "Reintentar",
    ejemplo: "perfil de ejemplo",
    plantilla: "ficha armada con plantilla",
    lecturaIA: "lectura de la IA",
    superpoderes: "Superpoderes",
    estilo: "Estilo",
    busca: "Busca",
    fricciones: "Posibles fricciones",
  },
  empezar: {
    paso: (n: number, t: number) => `Paso ${n} de ${t}`,
    atras: "Atrás",
    seguir: "Seguir",
    elige: "Elige una o más",
    nombre: { t: "¿Cómo te llamas?", p: "Solo tu primer nombre. Es lo único que verán los demás, junto a tu rol.", ph: "Camila" },
    rol: {
      t: "Tu rol",
      ops: { tecnico: "Técnico", comercial: "Comercial", producto: "Producto", diseno: "Diseño" } as Record<string, string>,
    },
    emprendio: {
      t: "¿Has emprendido antes?",
      ops: { nunca: "Nunca", una: "Una vez", varias: "Dos o más veces", ahora: "Tengo una startup ahora" } as Record<string, string>,
    },
    dedicacion: {
      t: "¿Cuánto tiempo le darías?",
      ops: { hackathon: "Una hackathon", part_time: "Part-time", full_time: "Full-time" } as Record<string, string>,
    },
    intereses: {
      t: "¿Qué te mueve?",
      ops: { ia: "IA", fintech: "Fintech", salud: "Salud", educacion: "Educación", clima: "Clima", otro: "Otro" } as Record<string, string>,
    },
    estilo: {
      t: "¿Cómo trabajas?",
      ops: { rapido: "Lanzar rápido", planificar: "Planificar", depende: "Depende" } as Record<string, string>,
    },
    buscaTipo: {
      t: "¿Qué buscas?",
      ops: { cofounder: "Cofounder", hackathon: "Equipo para una hackathon", sumarme: "Sumarme a un equipo" } as Record<string, string>,
    },
    buscaRoles: {
      t: "¿Qué perfil buscas?",
      ops: { tecnico: "Técnico", comercial: "Comercial", producto: "Producto", diseno: "Diseño" } as Record<string, string>,
    },
    frase: {
      t: "Una frase: qué buscas y por qué",
      p: "La IA la usa para tu ficha. Escríbela como se la dirías a alguien en un break.",
      ph: "Quiero construir algo en salud y me falta alguien que sepa vender.",
    },
    contacto: {
      t: "¿Cómo te contactan si hay match?",
      p: "Opcional. Solo lo ve quien te diga que sí también: lo garantiza la base de datos. La IA no lo lee.",
      link: "LinkedIn o CV (link)",
      linkPh: "linkedin.com/in/tu-perfil",
      contacto: "Correo, @ o WhatsApp",
      contactoPh: "tu@correo.com",
      linkMal: "Ese link no parece válido. Revísalo o déjalo vacío.",
      crear: "Crear mi ficha",
      saltar: "Crear sin contacto",
    },
    generando: { t: "Armando tu ficha…", p: "La IA está leyendo tus respuestas." },
    error: "No pudimos guardar tus respuestas. Intenta de nuevo.",
    errorFicha: "No pudimos armar tu ficha ahora. Tus respuestas quedaron guardadas.",
    lista: { t: (n: string) => `Listo, ${n}. Esta es tu ficha.`, cta: "Descubrir founders", rehacer: "Responder de nuevo" },
    respaldo: "Ficha armada con plantilla desde tus respuestas (la IA no estaba disponible).",
  },
  descubrir: {
    t: "Descubrir",
    cargando: "Buscando founders para ti…",
    vacio: { t: "Ya viste a todos por ahora", p: "Llega gente nueva a cada rato. Vuelve en unos minutos." },
    recargar: "Buscar de nuevo",
    error: "No pudimos cargar founders. Revisa tu conexión.",
    sinPerfil: "Primero arma tu ficha.",
    calzan: "Por qué podrían construir juntos",
    choque: "Dónde podrían chocar",
    like: "Me interesa",
    pass: "Paso",
    likeAria: "Me interesa",
    passAria: "Paso",
    esperando: (n: number) => (n === 1 ? "1 like esperando respuesta" : `${n} likes esperando respuesta`),
    matches: (n: number) => (n === 1 ? "1 match" : `${n} matches`),
    errorSwipe: "No se guardó tu respuesta. Intenta de nuevo.",
    porQue: {
      teBusca: (rol: string) => `Busca perfil ${rol}, y eso eres tú.`,
      loBuscas: (rol: string) => `Tú buscas perfil ${rol}, y eso es.`,
      intereses: (xs: string) => `Les mueve lo mismo: ${xs}.`,
      mismoEstilo: "Trabajan con el mismo ritmo.",
      generico: "Tienen perfiles distintos que pueden complementarse.",
    },
    chocan: {
      estilo: "Uno quiere lanzar rápido y el otro planificar: acuerden cómo deciden.",
      dedicacion: "No le darían el mismo tiempo: hablen del compromiso desde el inicio.",
      mismoRol: "Tienen el mismo rol: les puede faltar la otra mitad del equipo.",
      ninguno: "Nada evidente. Igual conviene acordar roles y tiempos.",
    },
  },
  match: {
    t: "¡Es un match!",
    p: (n: string) => `Tú y ${n} dijeron que sí. La base liberó su contacto.`,
    contacto: "Contacto",
    sinContacto: "No dejó contacto. Búscalo en el evento por su nombre.",
    nace: "Nació un equipo",
    suma: "Se sumaron al equipo",
    lleno: "Este match no cambia los equipos (ya tenían equipo o estaba lleno), pero el contacto queda liberado.",
    verEquipo: "Ver mi equipo",
    seguir: "Seguir descubriendo",
  },
  equipo: {
    t: "Mi equipo",
    cargando: "Cargando tu equipo…",
    vacio: { t: "Aún no tienes equipo", p: "Cuando hagas match, nace tu equipo aquí. Se completa con hasta 5 personas." },
    irDescubrir: "Ir a descubrir",
    miembros: (n: number) => `${n} de 5`,
    tu: "tú",
    falta: "Perfil que falta",
    completo: "Tienen todos los perfiles.",
    convocatorias: "Convocatorias que calzan con el equipo",
    convocatoriasYo: "Convocatorias que calzan contigo",
    calza: (xs: string) => `Calza por: ${xs}`,
    sinFeed: "Todavía no hay convocatorias que calcen.",
    verMas: "Ver",
    error: "No pudimos cargar tu equipo. Revisa tu conexión.",
    vivo: "en vivo",
    tipo: { noticia: "Noticia", convocatoria: "Convocatoria", fondo: "Fondo", evento: "Evento", hackathon: "Hackathon" } as Record<string, string>,
  },
};

type Dict = typeof es;

const en: Dict = {
  nav: { descubrir: "Discover", equipo: "My team", ficha: "My card" },
  rol: { tecnico: "Tech", comercial: "Business", producto: "Product", diseno: "Design" },
  ded: { hackathon: "For a hackathon", part_time: "Part-time", full_time: "Full-time" },
  exp: {
    nunca: "First time founding",
    una: "Founded once before",
    varias: "Founded several times",
    ahora: "Runs a startup now",
  },
  interes: { ia: "AI", fintech: "Fintech", salud: "Health", educacion: "Education", clima: "Climate", otro: "Other" },
  comun: {
    entrando: "Getting you into Yunta…",
    errorSesion: "We couldn’t open your session. Check your connection and try again.",
    reintentar: "Try again",
    ejemplo: "sample profile",
    plantilla: "card built from a template",
    lecturaIA: "AI reading",
    superpoderes: "Superpowers",
    estilo: "Style",
    busca: "Looking for",
    fricciones: "Possible friction",
  },
  empezar: {
    paso: (n, t) => `Step ${n} of ${t}`,
    atras: "Back",
    seguir: "Next",
    elige: "Pick one or more",
    nombre: { t: "What’s your name?", p: "Just your first name. It’s all others will see, next to your role.", ph: "Camila" },
    rol: { t: "Your role", ops: { tecnico: "Tech", comercial: "Business", producto: "Product", diseno: "Design" } },
    emprendio: {
      t: "Have you started something before?",
      ops: { nunca: "Never", una: "Once", varias: "Twice or more", ahora: "I run a startup now" },
    },
    dedicacion: {
      t: "How much time would you give?",
      ops: { hackathon: "One hackathon", part_time: "Part-time", full_time: "Full-time" },
    },
    intereses: {
      t: "What drives you?",
      ops: { ia: "AI", fintech: "Fintech", salud: "Health", educacion: "Education", clima: "Climate", otro: "Other" },
    },
    estilo: { t: "How do you work?", ops: { rapido: "Ship fast", planificar: "Plan first", depende: "It depends" } },
    buscaTipo: {
      t: "What are you looking for?",
      ops: { cofounder: "A cofounder", hackathon: "A hackathon team", sumarme: "To join a team" },
    },
    buscaRoles: {
      t: "Which profile are you looking for?",
      ops: { tecnico: "Tech", comercial: "Business", producto: "Product", diseno: "Design" },
    },
    frase: {
      t: "One sentence: what you’re looking for and why",
      p: "The AI uses it for your card. Write it like you’d say it during a break.",
      ph: "I want to build something in health and I need someone who can sell.",
    },
    contacto: {
      t: "How can people reach you after a match?",
      p: "Optional. Only someone who also says yes can see it: the database guarantees it. The AI doesn’t read it.",
      link: "LinkedIn or CV (link)",
      linkPh: "linkedin.com/in/your-profile",
      contacto: "Email, @ or WhatsApp",
      contactoPh: "you@email.com",
      linkMal: "That link doesn’t look right. Check it or leave it empty.",
      crear: "Create my card",
      saltar: "Create without contact",
    },
    generando: { t: "Building your card…", p: "The AI is reading your answers." },
    error: "We couldn’t save your answers. Please try again.",
    errorFicha: "We couldn’t build your card right now. Your answers are saved.",
    lista: { t: (n) => `Done, ${n}. This is your card.`, cta: "Discover founders", rehacer: "Answer again" },
    respaldo: "Card built from a template with your answers (the AI was unavailable).",
  },
  descubrir: {
    t: "Discover",
    cargando: "Finding founders for you…",
    vacio: { t: "You’ve seen everyone for now", p: "New people keep arriving. Come back in a few minutes." },
    recargar: "Search again",
    error: "We couldn’t load founders. Check your connection.",
    sinPerfil: "Build your card first.",
    calzan: "Why you could build together",
    choque: "Where you might clash",
    like: "Interested",
    pass: "Pass",
    likeAria: "Interested",
    passAria: "Pass",
    esperando: (n) => (n === 1 ? "1 like waiting for an answer" : `${n} likes waiting for an answer`),
    matches: (n) => (n === 1 ? "1 match" : `${n} matches`),
    errorSwipe: "Your answer wasn’t saved. Try again.",
    porQue: {
      teBusca: (rol) => `They’re looking for a ${rol} profile, and that’s you.`,
      loBuscas: (rol) => `You’re looking for a ${rol} profile, and that’s them.`,
      intereses: (xs) => `Same drive: ${xs}.`,
      mismoEstilo: "You work at the same pace.",
      generico: "Different profiles that could complement each other.",
    },
    chocan: {
      estilo: "One wants to ship fast, the other to plan: agree on how you decide.",
      dedicacion: "You’d give it different amounts of time: talk commitment early.",
      mismoRol: "Same role: you might be missing the other half of the team.",
      ninguno: "Nothing obvious. Still, agree on roles and time early.",
    },
  },
  match: {
    t: "It’s a match!",
    p: (n) => `You and ${n} both said yes. The database unlocked their contact.`,
    contacto: "Contact",
    sinContacto: "No contact left. Find them at the event by name.",
    nace: "A team was born",
    suma: "Joined the team",
    lleno: "This match doesn’t change teams (already in one, or it was full), but the contact is unlocked.",
    verEquipo: "See my team",
    seguir: "Keep discovering",
  },
  equipo: {
    t: "My team",
    cargando: "Loading your team…",
    vacio: { t: "No team yet", p: "When you match, your team is born here. Up to 5 people." },
    irDescubrir: "Go discover",
    miembros: (n) => `${n} of 5`,
    tu: "you",
    falta: "Missing profile",
    completo: "You have every profile.",
    convocatorias: "Calls that fit the team",
    convocatoriasYo: "Calls that fit you",
    calza: (xs) => `Fits on: ${xs}`,
    sinFeed: "No matching calls yet.",
    verMas: "Open",
    error: "We couldn’t load your team. Check your connection.",
    vivo: "live",
    tipo: { noticia: "News", convocatoria: "Call", fondo: "Fund", evento: "Event", hackathon: "Hackathon" },
  },
};

export const TEXTOS: Record<LangApp, Dict> = { es, en };

/** Textos de la app en el idioma elegido (por defecto ES) y el selector. */
export function useTextos() {
  const [lang, setLangState] = useState<LangApp>("es");
  useEffect(() => {
    const g = window.localStorage.getItem(KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- preferencia guardada (solo existe en el cliente)
    if (g === "en" || g === "es") setLangState(g);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: LangApp) => {
    setLangState(l);
    window.localStorage.setItem(KEY, l);
  };
  return { t: TEXTOS[lang], lang, setLang };
}
