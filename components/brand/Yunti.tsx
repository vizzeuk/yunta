"use client";

// Yunti, la mascota de Yunta: el ícono de la app (cuadrado azul redondeado) cobra vida
// y sus ojos son los dos anillos entrelazados del logo. Opciones descartadas en ./mascota-opciones.
import { OpcionC } from "./mascota-opciones/OpcionC";
import type { Pose, Tono } from "./mascota-opciones/comun";

export type YuntiPose = Pose;
export type YuntiTono = Tono;

export function Yunti({
  pose = "saluda",
  tono = "azul",
  size = 200,
  className,
  title,
}: {
  pose?: YuntiPose;
  tono?: YuntiTono;
  size?: number;
  className?: string;
  title?: string;
}) {
  return <OpcionC pose={pose} tono={tono} size={size} className={className} title={title} />;
}

/** Equipo: varios Yunti tomados de la mano. */
export function YuntisDeLaMano({
  tonos,
  size = 96,
  className,
}: {
  tonos: YuntiTono[];
  size?: number;
  className?: string;
}) {
  return (
    <div className={`flex items-end ${className ?? ""}`} aria-label={`Equipo de ${tonos.length} Yuntis tomados de la mano`}>
      {tonos.map((t, i) => (
        <div key={i} style={{ marginLeft: i === 0 ? 0 : -size * 0.1 }}>
          <Yunti pose="mano" tono={t} size={size} />
        </div>
      ))}
    </div>
  );
}
