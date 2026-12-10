// Fixture tipado con la forma de las tablas de .hack/DECISIONS.md.
// La portada lo usa mientras se conecta Supabase (T5). Solo primer nombre y rol.

export type Rol = "tecnico" | "comercial" | "producto" | "diseno";

export type Profile = {
  id: string;
  nombre: string;
  rol: Rol;
  emprendio: "nunca" | "una" | "varias" | "ahora";
  dedicacion: "hackathon" | "part_time" | "full_time";
  intereses: string[];
  estilo: "rapido" | "planificar" | "depende";
  busca_tipo: "cofounder" | "hackathon" | "sumarme";
  busca_roles: Rol[];
  frase: string;
  es_respaldo: boolean;
  created_at: string;
};

export type FounderCard = {
  profile_id: string;
  resumen: string;
  superpoderes: string[];
  estilo: string | null;
  busca: string | null;
  alertas: string[];
  fuente: "ia" | "respaldo";
  updated_at: string;
};

export type PairInsight = {
  profile_a: string;
  profile_b: string;
  por_que: string;
  choque: string;
  fuente: "ia" | "respaldo";
};

export type Team = { id: string; nombre: string; created_at: string };
export type TeamMember = { team_id: string; profile_id: string; joined_at: string };
export type Match = {
  id: string;
  profile_a: string;
  profile_b: string;
  team_id: string | null;
  created_at: string;
};

export type FeedItem = {
  id: string;
  tipo: "noticia" | "convocatoria" | "fondo" | "evento" | "hackathon";
  titulo: string;
  organizacion: string | null;
  url: string;
  fecha_cierre: string | null;
  tags: string[];
  resumen: string | null;
  created_at: string;
};

/** Actividad que pinta el ticker (en Supabase sale de matches/team_members por Realtime). */
export type Evento = {
  id: string;
  tipo: "match" | "equipo" | "ficha" | "lleno";
  /** Texto en español (respaldo si no hay datos estructurados). */
  texto: string;
  /** Personas del evento, para que la interfaz lo cuente en cada idioma. */
  quien?: { nombre: string; rol: Rol }[];
  /** Nombres de quienes fundaron el equipo (eventos de equipo). */
  equipo?: string[];
  /** Integrantes del equipo después del evento. */
  n?: number;
  /** El equipo nació con este match. */
  nace?: boolean;
  /** Actividad de perfiles de ejemplo (bots): la interfaz lo marca. */
  simulado?: boolean;
};

export const ROL_LABEL: Record<Rol, string> = {
  tecnico: "Tech",
  comercial: "Comercial",
  producto: "Producto",
  diseno: "Diseño",
};

const T0 = "2026-12-10T20:00:00-03:00";

const p = (
  id: string,
  nombre: string,
  rol: Rol,
  extra: Partial<Profile> = {},
): Profile => ({
  id,
  nombre,
  rol,
  emprendio: "una",
  dedicacion: "part_time",
  intereses: ["ia"],
  estilo: "rapido",
  busca_tipo: "cofounder",
  busca_roles: [],
  frase: "",
  es_respaldo: false,
  created_at: T0,
  ...extra,
});

export const profiles: Profile[] = [
  p("f01", "Catalina", "tecnico", {
    emprendio: "una",
    dedicacion: "full_time",
    intereses: ["ia", "salud"],
    busca_roles: ["comercial", "diseno"],
    frase: "Quiero construir IA para clínicas y me falta alguien que sepa vender.",
  }),
  p("f02", "Benjamín", "comercial", {
    emprendio: "varias",
    intereses: ["fintech", "ia"],
    busca_roles: ["tecnico"],
    frase: "Vendí software a pymes cinco años. Busco a quien lo construya conmigo.",
  }),
  p("f03", "Valentina", "diseno", {
    intereses: ["educacion", "ia"],
    busca_tipo: "hackathon",
    busca_roles: ["tecnico", "producto"],
    frase: "Diseño interfaces que la gente entiende a la primera.",
  }),
  p("f04", "Matías", "tecnico", {
    emprendio: "ahora",
    dedicacion: "full_time",
    intereses: ["clima"],
    busca_roles: ["comercial"],
    frase: "Tengo un MVP de medición de agua para regantes. Me falta negocio.",
  }),
  p("f05", "Fernanda", "producto", {
    intereses: ["salud"],
    busca_roles: ["tecnico", "diseno"],
    frase: "PM en una healthtech. Quiero lanzar lo mío este verano.",
  }),
  p("f06", "Tomás", "tecnico", { intereses: ["fintech"], busca_tipo: "hackathon" }),
  p("f07", "Javiera", "comercial", { intereses: ["educacion"] }),
  p("f08", "Ignacio", "producto", { intereses: ["ia"] }),
  p("f09", "Constanza", "diseno", { intereses: ["clima"] }),
  p("f10", "Sebastián", "tecnico", { intereses: ["ia"] }),
  p("f11", "Antonia", "comercial", { intereses: ["salud"] }),
  p("f12", "Joaquín", "tecnico", { intereses: ["educacion"] }),
  p("f13", "Francisca", "producto", { intereses: ["fintech"] }),
  p("f14", "Diego", "diseno", { intereses: ["ia"] }),
  p("f15", "Martina", "tecnico", { intereses: ["clima"] }),
  p("f16", "Cristóbal", "comercial", { intereses: ["ia"] }),
  p("f17", "Isidora", "diseno", { intereses: ["salud"] }),
  p("f18", "Agustín", "producto", { intereses: ["clima"] }),
  p("f19", "Trinidad", "tecnico", { intereses: ["fintech"] }),
  p("f20", "Nicolás", "comercial", { intereses: ["educacion"] }),
];

/** Quienes aparecen después (el ticker muestra "creó su ficha"). */
export const llegadas = ["f19", "f20"];

export const founderCards: FounderCard[] = [
  {
    profile_id: "f01",
    resumen:
      "Ingeniera que ya lanzó un producto y quiere llevar IA a clínicas pequeñas. Construye rápido y aprende hablando con usuarios.",
    superpoderes: ["Prototipa en un fin de semana", "IA aplicada a salud", "Ya emprendió una vez"],
    estilo: "Lanza rápido y corrige con datos reales.",
    busca: "Una persona comercial que abra las primeras 10 clínicas, y diseño para el piloto.",
    alertas: [
      "Puede adelantarse a construir antes de validar: acuerden una semana de entrevistas primero.",
      "Con alguien muy planificador, definan juntos qué es 'listo'.",
    ],
    fuente: "ia",
    updated_at: T0,
  },
];

/** El mazo de swipe de Catalina: por qué podrían construir juntos y dónde van a chocar. */
export const mazo: { profile_id: string; insight: PairInsight; like: boolean }[] = [
  {
    profile_id: "f02",
    like: true,
    insight: {
      profile_a: "f01",
      profile_b: "f02",
      por_que: "Tú construyes y él ya le vendió software a pymes: cubren producto y primeras ventas desde el día uno.",
      choque: "Él piensa en trimestres y tú en semanas. Pongan una meta de 30 días que sirva a los dos.",
      fuente: "ia",
    },
  },
  {
    profile_id: "f04",
    like: false,
    insight: {
      profile_a: "f01",
      profile_b: "f04",
      por_que: "Los dos son técnicos que ya lanzaron algo: se van a entender rápido en el código.",
      choque: "Les falta la misma pieza (negocio) y él ya tiene su propia startup en clima.",
      fuente: "ia",
    },
  },
  {
    profile_id: "f05",
    like: true,
    insight: {
      profile_a: "f01",
      profile_b: "f05",
      por_que: "Ella conoce el día a día de una healthtech y tú la tecnología: el problema de las clínicas ya les es familiar.",
      choque: "Ella quiere roadmap y tú quieres lanzar. Decidan quién tiene la última palabra en producto.",
      fuente: "ia",
    },
  },
  {
    profile_id: "f03",
    like: true,
    insight: {
      profile_a: "f01",
      profile_b: "f03",
      por_que: "Tu prototipo necesita verse confiable para un médico, y ella diseña para que se entienda a la primera.",
      choque: "Ella busca equipo para una hackathon y tú algo full-time. Partan por la hackathon y conversen después.",
      fuente: "ia",
    },
  },
];

export const teams: Team[] = [
  { id: "t1", nombre: "Equipo de Catalina y Benjamín", created_at: T0 },
  { id: "t2", nombre: "Equipo de Matías y Javiera", created_at: T0 },
  { id: "t3", nombre: "Equipo de Ignacio y Constanza", created_at: T0 },
  { id: "t4", nombre: "Equipo de Tomás y Joaquín", created_at: T0 },
];

export const teamMembers: TeamMember[] = [
  { team_id: "t1", profile_id: "f01", joined_at: T0 },
  { team_id: "t1", profile_id: "f02", joined_at: T0 },
  { team_id: "t1", profile_id: "f05", joined_at: T0 },
  { team_id: "t2", profile_id: "f04", joined_at: T0 },
  { team_id: "t2", profile_id: "f07", joined_at: T0 },
  { team_id: "t3", profile_id: "f08", joined_at: T0 },
  { team_id: "t3", profile_id: "f09", joined_at: T0 },
  { team_id: "t3", profile_id: "f10", joined_at: T0 },
  { team_id: "t4", profile_id: "f06", joined_at: T0 },
  { team_id: "t4", profile_id: "f12", joined_at: T0 },
];

export const matches: Match[] = [
  { id: "m1", profile_a: "f01", profile_b: "f02", team_id: "t1", created_at: T0 },
  { id: "m2", profile_a: "f01", profile_b: "f05", team_id: "t1", created_at: T0 },
  { id: "m3", profile_a: "f04", profile_b: "f07", team_id: "t2", created_at: T0 },
  { id: "m4", profile_a: "f08", profile_b: "f09", team_id: "t3", created_at: T0 },
  { id: "m5", profile_a: "f09", profile_b: "f10", team_id: "t3", created_at: T0 },
  { id: "m6", profile_a: "f06", profile_b: "f12", team_id: "t4", created_at: T0 },
];

/** Guion de la simulación: likes recíprocos que se van cumpliendo, en orden. */
export const guion: ({ tipo: "like"; a: string; b: string } | { tipo: "llega"; id: string })[] = [
  { tipo: "like", a: "f11", b: "f15" },
  { tipo: "like", a: "f03", b: "f01" },
  { tipo: "llega", id: "f19" },
  { tipo: "like", a: "f13", b: "f14" },
  { tipo: "like", a: "f16", b: "f18" },
  { tipo: "like", a: "f17", b: "f04" },
  { tipo: "like", a: "f19", b: "f13" },
  { tipo: "llega", id: "f20" },
  { tipo: "like", a: "f12", b: "f20" },
  { tipo: "like", a: "f14", b: "f08" },
  { tipo: "like", a: "f06", b: "f11" },
  { tipo: "like", a: "f18", b: "f02" },
];

/** Actividad inicial del ticker (lo más nuevo primero). */
export const eventosIniciales: Evento[] = [
  {
    id: "e3",
    tipo: "equipo",
    texto: "Sebastián se sumó al equipo de Ignacio y Constanza · 3 de 5",
    quien: [{ nombre: "Sebastián", rol: "tecnico" }],
    equipo: ["Ignacio", "Constanza"],
    n: 3,
  },
  {
    id: "e2",
    tipo: "match",
    texto: "Tomás (Tech) y Joaquín (Tech) hicieron match · se liberó el contacto",
    quien: [
      { nombre: "Tomás", rol: "tecnico" },
      { nombre: "Joaquín", rol: "tecnico" },
    ],
  },
  {
    id: "e1",
    tipo: "match",
    texto: "Catalina (Tech) y Fernanda (Producto) hicieron match · se liberó el contacto",
    quien: [
      { nombre: "Catalina", rol: "tecnico" },
      { nombre: "Fernanda", rol: "producto" },
    ],
  },
];

/** Hoy en el fixture: fijo, para que el servidor y el navegador pinten lo mismo. */
export const HOY = "2026-12-10";

export type FeedVista = FeedItem & { por_que: string };

export const feed: FeedVista[] = [
  {
    id: "i1",
    tipo: "hackathon",
    titulo: "Supabase Builder Day Santiago",
    organizacion: "Supabase",
    url: "https://supabase.com/events",
    fecha_cierre: "2026-12-10",
    tags: ["ia", "producto"],
    resumen: "90 minutos para construir y publicar. Vota la sala.",
    created_at: T0,
    por_que: "Ya tienes equipo de 3: es la forma más rápida de probar si trabajan bien juntos.",
  },
  {
    id: "i2",
    tipo: "convocatoria",
    titulo: "Start-Up Chile · Build",
    organizacion: "Start-Up Chile",
    url: "https://startupchile.org",
    fecha_cierre: "2026-12-19",
    tags: ["ia", "salud"],
    resumen: "Pre-aceleración para equipos con un prototipo y ganas de validarlo.",
    created_at: T0,
    por_que: "Piden equipo con perfil técnico y comercial: Catalina y Benjamín calzan justo.",
  },
  {
    id: "i3",
    tipo: "fondo",
    titulo: "Semilla Inicia",
    organizacion: "Corfo",
    url: "https://corfo.cl",
    fecha_cierre: "2027-01-15",
    tags: ["salud"],
    resumen: "Subsidio para validar un emprendimiento innovador en etapa temprana.",
    created_at: T0,
    por_que: "Tu piloto con clínicas es justo lo que financia: validar con clientes reales.",
  },
  {
    id: "i4",
    tipo: "evento",
    titulo: "Noche de founders de salud digital",
    organizacion: "Comunidad healthtech Santiago",
    url: "https://lu.ma",
    fecha_cierre: "2026-12-16",
    tags: ["salud"],
    resumen: "Charlas cortas y conversación con equipos que ya venden a clínicas.",
    created_at: T0,
    por_que: "Van médicos y compradores de clínicas: tus primeras 10 entrevistas, en una noche.",
  },
];

export const STATS_BASE = { founders: 0, matches: 0, equipos: 0 };
