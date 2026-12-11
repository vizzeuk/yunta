"use client";

// Opción 3 · Cursor. El cursor multijugador (como en Figma) cobra vida: dos que construyen
// juntos en la misma pantalla. El rasgo memorable es su etiqueta de nombre, que también habla.
import { Confeti, TINTA, TONOS, useIds, type PropsEquipo, type PropsMascota } from "./comun";

export function Tres({ pose = "saluda", tono = "azul", size = 200, className, title, etiqueta }: PropsMascota & { etiqueta?: string }) {
  const id = useIds();
  const [luz, base, sombra] = TONOS[tono];
  const texto = etiqueta ?? (pose === "saluda" ? "hola" : pose === "piensa" ? "• • •" : pose === "celebra" ? "¡match!" : undefined);
  const giro = pose === "saluda" ? -8 : pose === "celebra" ? 10 : pose === "piensa" ? 4 : 0;
  const salto = pose === "celebra" ? -8 : 0;
  const ancho = texto ? Math.max(48, texto.length * 9 + 22) : 0;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label={title ?? "Cursor, la mascota de Yunta"}>
      <defs>
        <linearGradient id={id("cur")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={luz} />
          <stop offset="45%" stopColor={base} />
          <stop offset="100%" stopColor={sombra} />
        </linearGradient>
        <filter id={id("sombra")} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor={TINTA} floodOpacity="0.22" />
        </filter>
      </defs>
      {pose === "celebra" && <Confeti tono={tono} />}
      <g transform={`translate(0 ${salto}) rotate(${giro} 96 110)`}>
        <path
          d="M58 34 L58 152 L90 124 L110 170 L134 160 L114 116 L154 114 Z"
          fill={`url(#${id("cur")})`}
          stroke="#ffffff"
          strokeWidth="7"
          strokeLinejoin="round"
          filter={`url(#${id("sombra")})`}
        />
        {pose === "celebra" ? (
          <>
            <path d="M68 98 Q74 90 80 98" stroke={TINTA} strokeWidth="3.6" fill="none" strokeLinecap="round" />
            <path d="M88 98 Q94 90 100 98" stroke={TINTA} strokeWidth="3.6" fill="none" strokeLinecap="round" />
            <path d="M76 108 Q84 118 92 108 Z" fill={TINTA} />
          </>
        ) : (
          <>
            <ellipse cx="74" cy="96" rx="5" ry="6.5" fill={TINTA} />
            <ellipse cx="94" cy="96" rx="5" ry="6.5" fill={TINTA} />
            <circle cx={pose === "piensa" ? 76 : 75.5} cy={pose === "piensa" ? 92.5 : 94} r="1.7" fill="#fff" />
            <circle cx={pose === "piensa" ? 96 : 95.5} cy={pose === "piensa" ? 92.5 : 94} r="1.7" fill="#fff" />
            <path d={pose === "piensa" ? "M79 112 L89 112" : "M77 110 Q84 116 91 110"} stroke={TINTA} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          </>
        )}
      </g>
      {texto && (
        <g transform={`translate(${pose === "saluda" ? 116 : 122} ${pose === "celebra" ? 28 : 34})`}>
          <rect width={ancho} height="28" rx="8" fill={etiqueta ? base : TINTA} />
          <text x={ancho / 2} y="19" textAnchor="middle" fill={etiqueta && tono === "hielo" ? TINTA : "#ffffff"} fontSize={etiqueta ? 17 : 14} fontWeight="600" fontFamily="inherit">
            {texto}
          </text>
        </g>
      )}
    </svg>
  );
}

const ROLES = ["Front", "Back", "Diseño", "IA", "Datos"];

/** Equipo: cursores con su rol, trabajando en la misma pantalla. */
export function EquipoTres({ tonos, size = 96, className }: PropsEquipo) {
  return (
    <div className={`flex items-end ${className ?? ""}`} aria-label={`Equipo de ${tonos.length} cursores`}>
      {tonos.map((t, i) => (
        <div key={i} style={{ marginLeft: i === 0 ? 0 : -size * 0.2, transform: `translateY(${i % 2 ? -size * 0.14 : 0}px)` }}>
          <Tres pose="mano" tono={t} size={size} etiqueta={ROLES[i % ROLES.length]} />
        </div>
      ))}
    </div>
  );
}
