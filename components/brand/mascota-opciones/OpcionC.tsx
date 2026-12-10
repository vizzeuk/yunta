"use client";

// Opción C · "Ícono vivo": el ícono de la app (cuadrado azul redondeado) cobra vida; sus ojos son los dos anillos entrelazados del logo.
import { useId } from "react";
import { Brazos, Piernas, Piso, TINTA, TONOS, Volumen, type Pose, type Tono } from "./comun";

export function OpcionC({
  pose = "saluda",
  tono = "azul",
  size = 200,
  className,
  title,
}: {
  pose?: Pose;
  tono?: Tono;
  size?: number;
  className?: string;
  title?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (n: string) => `c${n}${uid}`;
  const [luz, , , trazo] = TONOS[tono];
  const cuerpo = `url(#${id("cuerpo")})`;
  // anillos del logo a escala: radio 21, centros separados 25, trazo 11
  const r = 21;
  const L = 87.5;
  const R = 112.5;
  const Y = 96;
  const sw = 11;
  const corte = sw + 7;
  const feliz = pose === "celebra";
  const piensa = pose === "piensa";
  const pupila = tono === "noche" ? "#ffffff" : TINTA;
  const px = piensa ? 3 : 0;
  const py = piensa ? -4 : 2;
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
        <Volumen id={id} tono={tono} />
      </defs>
      <Piso id={id} />
      <Piernas tono={tono} y={168} />
      <Brazos pose={pose} tono={tono} frente={false} />
      <rect x="32" y="36" width="136" height="136" rx="44" fill={cuerpo} />
      <ellipse cx="66" cy="58" rx="20" ry="9" transform="rotate(-30 66 58)" fill="#fff" opacity={0.32} filter={`url(#${id("blur")})`} />
      {/* ojos = el nudo: A en L, B en R, con cruces por encima y por debajo */}
      <path d={`M${L - r} ${Y} A${r} ${r} 0 0 1 ${L + r} ${Y}`} stroke={trazo} strokeWidth={sw} strokeLinecap="round" fill="none" />
      <circle cx={R} cy={Y} r={r} stroke={cuerpo} strokeWidth={corte} fill="none" />
      <circle cx={R} cy={Y} r={r} stroke={trazo} strokeWidth={sw} fill="none" />
      <path d={`M${L + r} ${Y} A${r} ${r} 0 0 1 ${L - r} ${Y}`} stroke={cuerpo} strokeWidth={corte} fill="none" />
      <path d={`M${L + r} ${Y} A${r} ${r} 0 0 1 ${L - r} ${Y}`} stroke={trazo} strokeWidth={sw} strokeLinecap="round" fill="none" />
      {/* pupilas */}
      {feliz ? (
        <g stroke={pupila} strokeWidth={4.5} strokeLinecap="round" fill="none">
          <path d={`M${L - 13} ${Y + 3} Q${L - 7} ${Y - 5} ${L - 1} ${Y + 3}`} />
          <path d={`M${R + 1} ${Y + 3} Q${R + 7} ${Y - 5} ${R + 13} ${Y + 3}`} />
        </g>
      ) : (
        <g>
          <circle cx={L - 7 + px} cy={Y + py} r={6} fill={pupila} />
          <circle cx={R + 7 + px} cy={Y + py} r={6} fill={pupila} />
          <circle cx={L - 5 + px} cy={Y + py - 2.5} r={2} fill={tono === "noche" ? TINTA : "#fff"} />
          <circle cx={R + 9 + px} cy={Y + py - 2.5} r={2} fill={tono === "noche" ? TINTA : "#fff"} />
        </g>
      )}
      {/* mejillas y boca */}
      <ellipse cx="58" cy="132" rx="8" ry="4.5" fill={luz} opacity={0.6} />
      <ellipse cx="142" cy="132" rx="8" ry="4.5" fill={luz} opacity={0.6} />
      {feliz ? (
        <path d="M88 132 Q100 150 112 132 Z" fill={pupila} stroke={pupila} strokeWidth={4} strokeLinejoin="round" />
      ) : piensa ? (
        <path d="M93 137 Q102 140 110 134" stroke={pupila} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      ) : (
        <path d="M89 134 Q100 145 111 134" stroke={pupila} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      )}
      <Brazos pose={pose} tono={tono} frente />
    </svg>
  );
}
