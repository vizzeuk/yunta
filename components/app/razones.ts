// "Por qué podrían construir juntos" y "dónde podrían chocar", por reglas simples
// (roles que se buscan, intereses en común, estilo y dedicación). Sin LLM.
import type { TEXTOS } from "@/lib/i18n-app";
import type { Perfil } from "./tipos";

type T = (typeof TEXTOS)["es"];

export function razones(yo: Perfil, otro: Perfil, t: T): { porQue: string[]; choque: string } {
  const porQue: string[] = [];
  if (otro.busca_roles.includes(yo.rol)) porQue.push(t.descubrir.porQue.teBusca(t.rol[yo.rol].toLowerCase()));
  if (yo.busca_roles.includes(otro.rol)) porQue.push(t.descubrir.porQue.loBuscas(t.rol[otro.rol].toLowerCase()));
  const comunes = otro.intereses.filter((i) => yo.intereses.includes(i) && i !== "otro");
  if (comunes.length) porQue.push(t.descubrir.porQue.intereses(comunes.map((i) => t.interes[i] ?? i).join(", ")));
  if (porQue.length < 2 && yo.estilo === otro.estilo && yo.estilo !== "depende") porQue.push(t.descubrir.porQue.mismoEstilo);
  if (!porQue.length) porQue.push(t.descubrir.porQue.generico);

  let choque: string = t.descubrir.chocan.ninguno;
  const estilos = new Set([yo.estilo, otro.estilo]);
  if (estilos.has("rapido") && estilos.has("planificar")) choque = t.descubrir.chocan.estilo;
  else if (yo.dedicacion !== otro.dedicacion && (yo.dedicacion === "hackathon" || otro.dedicacion === "hackathon"))
    choque = t.descubrir.chocan.dedicacion;
  else if (yo.rol === otro.rol) choque = t.descubrir.chocan.mismoRol;

  return { porQue: porQue.slice(0, 2), choque };
}
