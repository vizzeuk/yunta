"use client";

// Yunti, la mascota de Yunta. Hay cuatro opciones en ./mascota-v2 (Uno buey, Dos pajarita,
// Tres cursor, Cuatro chinchilla); para cambiar de mascota en toda la app, edita MASCOTA_ACTIVA.
// La ronda anterior (descartada) sigue en ./mascota-opciones.
import type { ComponentType } from "react";
import { Uno, EquipoUno } from "./mascota-v2/Uno";
import { Dos, EquipoDos } from "./mascota-v2/Dos";
import { Tres, EquipoTres } from "./mascota-v2/Tres";
import { Cuatro, EquipoCuatro } from "./mascota-v2/Cuatro";
import type { PropsEquipo, PropsMascota } from "./mascota-v2/comun";
import type { Pose, Tono } from "./mascota-opciones/comun";

const MASCOTAS: Record<string, { Personaje: ComponentType<PropsMascota>; Equipo: ComponentType<PropsEquipo> }> = {
  uno: { Personaje: Uno, Equipo: EquipoUno },
  dos: { Personaje: Dos, Equipo: EquipoDos },
  tres: { Personaje: Tres, Equipo: EquipoTres },
  cuatro: { Personaje: Cuatro, Equipo: EquipoCuatro },
};

export const MASCOTA_ACTIVA: "uno" | "dos" | "tres" | "cuatro" = "dos";

export type YuntiPose = Pose;
export type YuntiTono = Tono;

export function Yunti(props: {
  pose?: YuntiPose;
  tono?: YuntiTono;
  size?: number;
  className?: string;
  title?: string;
}) {
  const { Personaje } = MASCOTAS[MASCOTA_ACTIVA];
  return <Personaje {...props} />;
}

/** Equipo: varios Yunti juntos (la forma depende de la mascota activa). */
export function YuntisDeLaMano({ tonos, size = 96, className }: { tonos: YuntiTono[]; size?: number; className?: string }) {
  const { Equipo } = MASCOTAS[MASCOTA_ACTIVA];
  return <Equipo tonos={tonos} size={size} className={className} />;
}
