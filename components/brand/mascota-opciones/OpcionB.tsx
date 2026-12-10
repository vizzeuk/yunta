"use client";

// Opción B · "Manos-anillo": cuerpo redondo; cada mano es un anillo. Al darse la mano, dos Yuntis forman el logo.
import { useId } from "react";
import { Brazos, Cara, Piernas, Piso, TONOS, Volumen, type Pose, type Tono } from "./comun";

export function OpcionB({ pose = "saluda", tono = "azul", size = 200 }: { pose?: Pose; tono?: Tono; size?: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (n: string) => `b${n}${uid}`;
  const [, , , trazo] = TONOS[tono];
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 200 220" overflow="visible" role="img" aria-label="Yunti">
      <defs>
        <Volumen id={id} tono={tono} />
      </defs>
      <Piso id={id} />
      <Piernas tono={tono} y={166} />
      <Brazos pose={pose} tono={tono} frente={false} manoAnillo />
      <circle cx="100" cy="106" r="66" fill={`url(#${id("cuerpo")})`} />
      <ellipse cx="72" cy="70" rx="20" ry="11" transform="rotate(-35 72 70)" fill="#fff" opacity={0.3} filter={`url(#${id("blur")})`} />
      {/* visor blanco */}
      <rect x="58" y="76" width="84" height="54" rx="27" fill={trazo === "#ffffff" ? "#fff" : "#fff"} />
      <Cara pose={pose} cx={100} cy={96} sep={16} />
      <Brazos pose={pose} tono={tono} frente manoAnillo />
    </svg>
  );
}
