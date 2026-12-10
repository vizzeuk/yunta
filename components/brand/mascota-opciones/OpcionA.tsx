"use client";

// Opción A · "Anillo": Yunti ES uno de los anillos del logo, con la cara en el centro.
import { useId } from "react";
import { Brazos, Cara, Piernas, Piso, TONOS, Volumen, type Pose, type Tono } from "./comun";

export function OpcionA({ pose = "saluda", tono = "azul", size = 200 }: { pose?: Pose; tono?: Tono; size?: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (n: string) => `a${n}${uid}`;
  const [luz, base, sombra] = TONOS[tono];
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 200 220" overflow="visible" role="img" aria-label="Yunti">
      <defs>
        <Volumen id={id} tono={tono} />
      </defs>
      <Piso id={id} />
      <Piernas tono={tono} y={160} />
      <Brazos pose={pose} tono={tono} frente={false} />
      {/* el anillo: trazo grueso con volumen */}
      <circle cx="100" cy="102" r="58" stroke={`url(#${id("cuerpo")})`} strokeWidth="32" fill="none" />
      <path d="M52 78 A58 58 0 0 1 96 44" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity={0.35} fill="none" filter={`url(#${id("blur2")})`} />
      {/* la cara, en el hueco del anillo */}
      <circle cx="100" cy="102" r="42.5" fill={tono === "noche" ? "#e9eefc" : "#fff"} />
      <circle cx="100" cy="102" r="42.5" fill="none" stroke={sombra} strokeOpacity={0.18} strokeWidth="5" />
      <ellipse cx="74" cy="114" rx="7" ry="4.5" fill={luz} opacity={0.7} />
      <ellipse cx="126" cy="114" rx="7" ry="4.5" fill={luz} opacity={0.7} />
      <Cara pose={pose} cx={100} cy={98} sep={14} />
      <Brazos pose={pose} tono={tono} frente />
      <circle cx="0" cy="0" r="0" fill={base} />
    </svg>
  );
}
