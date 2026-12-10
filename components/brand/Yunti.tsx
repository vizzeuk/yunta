"use client";

import { useId } from "react";
import { Nudo } from "./Logo";

export type YuntiPose = "saluda" | "piensa" | "celebra" | "mano";
export type YuntiTono = "azul" | "cielo" | "marino" | "hielo" | "noche";

// [luz, base, sombra] de cada tono: volumen de plastilina con radiales suaves.
const TONOS: Record<YuntiTono, [string, string, string]> = {
  azul: ["#8fb3ff", "#2f6bff", "#1840b8"],
  cielo: ["#b5d6ff", "#4e9bff", "#1f62d0"],
  marino: ["#7489e0", "#2741b5", "#13287a"],
  hielo: ["#ffffff", "#a9c4ff", "#6188e6"],
  noche: ["#5d6787", "#222a45", "#0b0f1a"],
};

type Brazo = { x: number; y: number; ang: number; largo: number; frente?: boolean };

// Brazos: rectángulo redondeado que sale del hombro (x,y) girado `ang` grados (0 = hacia abajo).
const POSES: Record<YuntiPose, Brazo[]> = {
  saluda: [
    { x: 42, y: 128, ang: 28, largo: 40 },
    { x: 158, y: 112, ang: -140, largo: 62 },
  ],
  piensa: [
    { x: 42, y: 128, ang: 24, largo: 40 },
    { x: 150, y: 160, ang: 128, largo: 36, frente: true },
  ],
  celebra: [
    { x: 42, y: 114, ang: 140, largo: 48 },
    { x: 158, y: 114, ang: -140, largo: 48 },
  ],
  mano: [
    { x: 40, y: 132, ang: 72, largo: 44 },
    { x: 160, y: 132, ang: -72, largo: 44 },
  ],
};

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
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [luz, base, sombra] = TONOS[tono];
  const g = (n: string) => `${n}-${uid}`;
  const brazos = POSES[pose];
  const feliz = pose === "celebra";
  const piensa = pose === "piensa";
  const ojoClaro = tono === "noche" ? "#e9eefc" : "#ffffff";

  const brazo = (b: Brazo, i: number) => (
    <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.ang})`}>
      <rect x={-12} y={-6} width={24} height={b.largo + 6} rx={12} fill={`url(#${g("brazo")})`} />
      <circle cx={0} cy={b.largo} r={13} fill={`url(#${g("brazo")})`} />
      <circle cx={-4} cy={b.largo - 4} r={4} fill="#fff" opacity={0.25} />
    </g>
  );

  return (
    <svg
      width={size}
      height={size * 1.1}
      viewBox="0 0 200 220"
      overflow="visible"
      className={className}
      role="img"
      aria-label={title ?? "Yunti, la mascota de Yunta"}
    >
      <defs>
        <radialGradient id={g("cuerpo")} cx="36%" cy="28%" r="78%">
          <stop offset="0%" stopColor={luz} />
          <stop offset="42%" stopColor={base} />
          <stop offset="100%" stopColor={sombra} />
        </radialGradient>
        <radialGradient id={g("brazo")} cx="35%" cy="25%" r="85%">
          <stop offset="0%" stopColor={luz} />
          <stop offset="55%" stopColor={base} />
          <stop offset="100%" stopColor={sombra} />
        </radialGradient>
        <radialGradient id={g("pie")} cx="40%" cy="20%" r="90%">
          <stop offset="0%" stopColor={base} />
          <stop offset="100%" stopColor={sombra} />
        </radialGradient>
        <radialGradient id={g("rebote")} cx="70%" cy="85%" r="45%">
          <stop offset="0%" stopColor={luz} stopOpacity={0.55} />
          <stop offset="100%" stopColor={luz} stopOpacity={0} />
        </radialGradient>
        <filter id={g("blur")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id={g("blur2")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {/* sombra en el piso */}
      <ellipse cx="100" cy="210" rx="58" ry="8" fill="#0b0f1a" opacity={0.16} filter={`url(#${g("blur2")})`} />

      {/* pies */}
      <ellipse cx="74" cy="200" rx="21" ry="12" fill={`url(#${g("pie")})`} />
      <ellipse cx="126" cy="200" rx="21" ry="12" fill={`url(#${g("pie")})`} />

      {/* brazos de atrás */}
      {brazos.filter((b) => !b.frente).map(brazo)}

      {/* cuerpo: frijol redondo, un poco ladeado */}
      <path
        d="M104 34 C152 34 176 80 175 130 C174 176 142 202 100 202 C58 202 25 177 25 131 C25 82 54 34 104 34 Z"
        fill={`url(#${g("cuerpo")})`}
      />
      <path
        d="M104 34 C152 34 176 80 175 130 C174 176 142 202 100 202 C58 202 25 177 25 131 C25 82 54 34 104 34 Z"
        fill={`url(#${g("rebote")})`}
      />
      {/* brillo de plastilina */}
      <ellipse
        cx="70"
        cy="72"
        rx="22"
        ry="13"
        transform="rotate(-32 70 72)"
        fill="#fff"
        opacity={tono === "hielo" ? 0.7 : 0.32}
        filter={`url(#${g("blur")})`}
      />

      {/* ojos */}
      {feliz ? (
        <g stroke="#0b0f1a" strokeWidth="7" strokeLinecap="round" fill="none">
          <path d="M70 102 Q82 88 94 102" />
          <path d="M110 102 Q122 88 134 102" />
        </g>
      ) : (
        <g>
          <ellipse cx="82" cy="100" rx="16" ry="19" fill={ojoClaro} />
          <ellipse cx="122" cy="100" rx="16" ry="19" fill={ojoClaro} />
          <circle cx={piensa ? 87 : 85} cy={piensa ? 92 : 103} r="9.5" fill="#0b0f1a" />
          <circle cx={piensa ? 127 : 125} cy={piensa ? 92 : 103} r="9.5" fill="#0b0f1a" />
          <circle cx={piensa ? 90 : 88} cy={piensa ? 88 : 99} r="3.2" fill="#fff" />
          <circle cx={piensa ? 130 : 128} cy={piensa ? 88 : 99} r="3.2" fill="#fff" />
        </g>
      )}

      {/* mejillas */}
      <ellipse cx="64" cy="124" rx="9" ry="5" fill={luz} opacity={0.55} />
      <ellipse cx="140" cy="124" rx="9" ry="5" fill={luz} opacity={0.55} />

      {/* boca */}
      {feliz ? (
        <path d="M90 120 Q102 138 114 120 Z" fill="#0b0f1a" stroke="#0b0f1a" strokeWidth="4" strokeLinejoin="round" />
      ) : piensa ? (
        <path d="M96 128 Q104 124 111 127" stroke="#0b0f1a" strokeWidth="5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M92 124 Q102 134 112 124" stroke="#0b0f1a" strokeWidth="5" strokeLinecap="round" fill="none" />
      )}

      {/* el nudo de Yunta en la panza, en relieve */}
      <g transform="translate(76 142)" opacity={0.25}>
        <g transform="translate(0 2.5)">
          <Nudo size={48} color={sombra} fondo={base} />
        </g>
      </g>
      <g transform="translate(76 142)">
        <Nudo size={48} color={tono === "hielo" ? "#ffffff" : "#ffffff"} fondo={base} />
      </g>

      {/* brazo de adelante (piensa) */}
      {brazos.filter((b) => b.frente).map(brazo)}
    </svg>
  );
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
        <div key={i} style={{ marginLeft: i === 0 ? 0 : -size * 0.12 }} className={i % 2 ? "translate-y-1" : ""}>
          <Yunti pose="mano" tono={t} size={size} />
        </div>
      ))}
    </div>
  );
}
