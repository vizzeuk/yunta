"use client";

// Opción 4 · Chinchilla. Animal chileno, redondo y suave, en grises fríos; el rasgo memorable
// son sus orejas enormes y redondas. Su bufanda lleva el azul de la marca (y cambia por persona en el equipo).
import { Confeti, Pensamiento, TINTA, TONOS, useIds, type PropsEquipo, type PropsMascota } from "./comun";

const PELO = ["#f4f6fa", "#c6cedb", "#8592a8"] as const;

export function Cuatro({ pose = "saluda", tono = "azul", size = 200, className, title }: PropsMascota) {
  const id = useIds();
  const [luz, base, sombra] = TONOS[tono];
  const salto = pose === "celebra" ? -8 : 0;
  const pata = (cx: number, cy: number, k: string) => (
    <ellipse key={k} cx={cx} cy={cy} rx="11" ry="12" fill={PELO[0]} stroke={PELO[2]} strokeOpacity="0.45" strokeWidth="1.5" />
  );
  const patas =
    pose === "saluda"
      ? [pata(38, 140, "a"), pata(166, 86, "b")]
      : pose === "piensa"
        ? [pata(38, 140, "a"), pata(116, 128, "b")]
        : pose === "celebra"
          ? [pata(34, 84, "a"), pata(166, 84, "b")]
          : [pata(34, 140, "a"), pata(166, 140, "b")];
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label={title ?? "Chinchilla, la mascota de Yunta"}>
      <defs>
        <radialGradient id={id("pelo")} cx="80" cy="80" r="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={PELO[0]} />
          <stop offset="55%" stopColor={PELO[1]} />
          <stop offset="100%" stopColor={PELO[2]} />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="190" rx={pose === "celebra" ? 46 : 58} ry="6" fill={TINTA} opacity="0.12" />
      {pose === "celebra" && <Confeti tono={tono} />}
      <g transform={`translate(0 ${salto})`}>
        <path d="M150 160 C192 160 198 110 174 96 C160 88 148 100 156 110 C168 120 166 142 146 144 Z" fill={PELO[2]} />
        <circle cx="62" cy="54" r="30" fill={PELO[1]} />
        <circle cx="62" cy="56" r="19" fill="#e6ebf4" />
        <circle cx="138" cy="54" r="30" fill={PELO[1]} />
        <circle cx="138" cy="56" r="19" fill="#e6ebf4" />
        <path d="M100 64 C150 64 168 100 166 134 C164 168 138 184 100 184 C62 184 36 168 34 134 C32 100 50 64 100 64 Z" fill={`url(#${id("pelo")})`} />
        <ellipse cx="100" cy="158" rx="36" ry="24" fill="#f7f9fc" />
        <path d="M50 124 Q100 144 150 124 L152 136 Q100 158 48 136 Z" fill={base} />
        <path d="M120 138 L132 166 L118 168 L110 141 Z" fill={sombra} />
        <path d="M50 124 Q100 144 150 124" stroke={luz} strokeWidth="2" fill="none" opacity="0.7" />
        {pose === "celebra" ? (
          <>
            <path d="M72 100 Q80 90 88 100" stroke={TINTA} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M112 100 Q120 90 128 100" stroke={TINTA} strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="80" cy="98" rx="8" ry="10" fill={TINTA} />
            <ellipse cx="120" cy="98" rx="8" ry="10" fill={TINTA} />
            <circle cx={pose === "piensa" ? 83 : 82.5} cy={pose === "piensa" ? 92 : 94.5} r="2.8" fill="#fff" />
            <circle cx={pose === "piensa" ? 123 : 122.5} cy={pose === "piensa" ? 92 : 94.5} r="2.8" fill="#fff" />
          </>
        )}
        <path d="M96 108 L104 108 L100 113 Z" fill="#3a4256" strokeLinejoin="round" stroke="#3a4256" strokeWidth="2" />
        <path d={pose === "celebra" ? "M93 116 Q100 124 107 116 Z" : "M94 117 Q100 121 106 117"} stroke={TINTA} strokeWidth="2.2" fill={pose === "celebra" ? TINTA : "none"} strokeLinecap="round" />
        <g stroke={PELO[2]} strokeWidth="1.6" strokeLinecap="round">
          <line x1="70" y1="110" x2="46" y2="104" />
          <line x1="70" y1="114" x2="44" y2="116" />
          <line x1="130" y1="110" x2="154" y2="104" />
          <line x1="130" y1="114" x2="156" y2="116" />
        </g>
        {patas}
        <ellipse cx="80" cy="184" rx="13" ry="6" fill={PELO[0]} stroke={PELO[2]} strokeOpacity="0.4" />
        <ellipse cx="120" cy="184" rx="13" ry="6" fill={PELO[0]} stroke={PELO[2]} strokeOpacity="0.4" />
      </g>
      {pose === "piensa" && <Pensamiento x={160} y={46} />}
    </svg>
  );
}

/** Equipo: chinchillas apiñadas, cada una con la bufanda de su color. */
export function EquipoCuatro({ tonos, size = 96, className }: PropsEquipo) {
  return (
    <div className={`flex items-end ${className ?? ""}`} aria-label={`Equipo de ${tonos.length} chinchillas`}>
      {tonos.map((t, i) => (
        <div key={i} style={{ marginLeft: i === 0 ? 0 : -size * 0.26 }}>
          <Cuatro pose="mano" tono={t} size={size} />
        </div>
      ))}
    </div>
  );
}
