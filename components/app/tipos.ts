// Tipos de las filas que usa la app (espejo de supabase/migrations/*_esquema.sql).
export type Rol = "tecnico" | "comercial" | "producto" | "diseno";

export type Perfil = {
  id: string;
  nombre: string;
  rol: Rol;
  emprendio: "nunca" | "una" | "varias" | "ahora";
  dedicacion: "hackathon" | "part_time" | "full_time";
  intereses: string[];
  estilo: "rapido" | "planificar" | "depende";
  busca_tipo: "cofounder" | "hackathon" | "sumarme";
  busca_roles: string[];
  frase: string;
  es_respaldo: boolean;
  created_at?: string;
};

export type Ficha = {
  profile_id: string;
  resumen: string;
  superpoderes: string[];
  estilo: string | null;
  busca: string | null;
  alertas: string[];
  fuente: "ia" | "respaldo";
};

export type Privado = { profile_id: string; link: string | null; contacto: string | null };

export type Match = { id: string; profile_a: string; profile_b: string; team_id: string | null; created_at: string };

export type FeedItem = {
  id: string;
  tipo: string;
  titulo: string;
  organizacion: string | null;
  url: string;
  fecha_cierre: string | null;
  tags: string[];
  resumen: string | null;
};

export const ROLES: Rol[] = ["tecnico", "comercial", "producto", "diseno"];

export const AVATAR: Record<Rol, string> = {
  tecnico: "bg-azul text-white",
  comercial: "bg-tinta text-white",
  producto: "bg-azul-200 text-azul-800",
  diseno: "bg-white text-azul ring-2 ring-inset ring-azul",
};

/** Link seguro para un <a href>: solo http(s). */
export function linkSeguro(x: string | null | undefined): string | null {
  if (!x) return null;
  try {
    const u = new URL(x);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}
