"use client";

// Opción 2 · Pajarita. La pajarita de papel de origami: hecha de pliegues, sin brazos ni piernas.
// Se arma doblando (como un equipo que se arma) y en grupo vuela en bandada.
import { Confeti, Pensamiento, TINTA, TONOS, useIds, type PropsEquipo, type PropsMascota } from "./comun";

export function Dos({ pose = "saluda", tono = "azul", size = 200, className, title }: PropsMascota) {
  const id = useIds();
  const [luz, base, sombra] = TONOS[tono];
  const ala = pose === "saluda" ? -22 : pose === "celebra" ? -34 : 0;
  const salto = pose === "celebra" ? -10 : 0;
  const cabeza = pose === "piensa" ? 10 : 0;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label={title ?? "Pajarita, la mascota de Yunta"}>
      <defs>
        <linearGradient id={id("ala")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={luz} />
          <stop offset="100%" stopColor={base} />
        </linearGradient>
      </defs>
      <ellipse cx="102" cy="176" rx={pose === "celebra" ? 46 : 58} ry="6" fill={TINTA} opacity="0.12" />
      {pose === "celebra" && <Confeti tono={tono} />}
      <g transform={`translate(0 ${18 + salto})`} strokeLinejoin="round">
        <polygon points="24,86 80,106 58,142" fill={luz} />
        <polygon points="24,86 80,106 62,112" fill="#ffffff" opacity="0.35" />
        <polygon points="58,142 80,106 124,106 148,142" fill={sombra} />
        <polygon points="80,106 124,106 102,126" fill={base} opacity="0.6" />
        <g transform={`rotate(${cabeza} 124 108)`}>
          <polygon points="120,106 148,142 152,60" fill={base} />
          <polygon points="148,54 182,74 150,86" fill={luz} />
          <polygon points="150,70 182,74 150,86" fill={base} opacity="0.45" />
          {pose === "celebra" ? (
            <path d="M152 68 Q157 62 162 68" stroke={TINTA} strokeWidth="3" fill="none" strokeLinecap="round" />
          ) : (
            <>
              <circle cx="157" cy="68" r="3.8" fill={TINTA} />
              <circle cx={pose === "piensa" ? 158.6 : 158.2} cy={pose === "piensa" ? 66 : 66.6} r="1.2" fill="#fff" />
            </>
          )}
        </g>
        <g transform={`rotate(${ala} 104 108)`}>
          <polygon points="80,108 128,108 98,40" fill={`url(#${id("ala")})`} />
          <polygon points="98,40 128,108 108,108" fill={sombra} opacity="0.35" />
          <line x1="98" y1="40" x2="108" y2="108" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.2" />
        </g>
      </g>
      {pose === "piensa" && <Pensamiento x={170} y={60} />}
    </svg>
  );
}

/** Equipo: una bandada de pajaritas en formación. */
export function EquipoDos({ tonos, size = 96, className }: PropsEquipo) {
  return (
    <div className={`flex items-end ${className ?? ""}`} aria-label={`Bandada de ${tonos.length}`}>
      {tonos.map((t, i) => (
        <div key={i} style={{ marginLeft: i === 0 ? 0 : -size * 0.18, transform: `translateY(${i % 2 ? -size * 0.16 : 0}px)` }}>
          <Dos pose={i % 2 ? "saluda" : "mano"} tono={t} size={size} />
        </div>
      ))}
    </div>
  );
}
