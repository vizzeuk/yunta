"use client";

// Opción 1 · Buey. "Yunta" es la pareja de bueyes que ara junta: la mascota es un buey joven,
// solo cabeza, con dos cuernos grandes como silueta reconocible. En equipo los une el yugo.
import { Confeti, Pensamiento, TINTA, TONOS, useIds, type PropsEquipo, type PropsMascota } from "./comun";

export function Uno({ pose = "saluda", tono = "azul", size = 200, className, title }: PropsMascota) {
  const id = useIds();
  const [luz, base, sombra] = TONOS[tono];
  const hocico = tono === "hielo" ? "#ffffff" : "#e3ebff";
  const giro = pose === "saluda" ? -7 : pose === "piensa" ? 6 : 0;
  const salto = pose === "celebra" ? -8 : 0;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label={title ?? "Buey, la mascota de Yunta"}>
      <defs>
        <radialGradient id={id("cab")} cx="78" cy="66" r="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={luz} />
          <stop offset="48%" stopColor={base} />
          <stop offset="100%" stopColor={sombra} />
        </radialGradient>
        <linearGradient id={id("cuerno")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#c3cde0" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="188" rx={pose === "celebra" ? 42 : 52} ry="6" fill={TINTA} opacity="0.12" />
      {pose === "celebra" && <Confeti tono={tono} />}
      <g transform={`translate(0 ${salto}) rotate(${giro} 100 120)`}>
        <path d="M60 80 C40 78 24 62 24 38 C24 31 29 29 33 34 C41 50 54 57 70 61 Z" fill={`url(#${id("cuerno")})`} />
        <path d="M140 80 C160 78 176 62 176 38 C176 31 171 29 167 34 C159 50 146 57 130 61 Z" fill={`url(#${id("cuerno")})`} />
        <ellipse cx="40" cy="100" rx="19" ry="9" transform="rotate(-18 40 100)" fill={sombra} />
        <ellipse cx="42" cy="100" rx="11" ry="4.5" transform="rotate(-18 42 100)" fill={luz} opacity="0.7" />
        <ellipse cx="160" cy="100" rx="19" ry="9" transform="rotate(18 160 100)" fill={sombra} />
        <ellipse cx="158" cy="100" rx="11" ry="4.5" transform="rotate(18 158 100)" fill={luz} opacity="0.7" />
        <path d="M100 52 C142 52 158 76 156 108 C154 142 134 170 100 170 C66 170 46 142 44 108 C42 76 58 52 100 52 Z" fill={`url(#${id("cab")})`} />
        <path d="M84 58 C86 42 98 38 102 48 C108 38 122 44 116 60 C106 54 94 54 84 58 Z" fill={sombra} />
        <ellipse cx="100" cy="144" rx="40" ry="24" fill={hocico} />
        <ellipse cx="86" cy="142" rx="5" ry="3.6" fill={sombra} />
        <ellipse cx="114" cy="142" rx="5" ry="3.6" fill={sombra} />
        {pose === "celebra" ? (
          <path d="M90 154 Q100 164 110 154 Z" fill={TINTA} />
        ) : (
          <path d="M92 155 Q100 160 108 155" stroke={TINTA} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        )}
        {pose === "celebra" ? (
          <>
            <path d="M68 108 Q76 98 84 108" stroke={TINTA} strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M116 108 Q124 98 132 108" stroke={TINTA} strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="76" cy="106" rx="7" ry="9" fill={TINTA} />
            <circle cx={pose === "piensa" ? 79 : 78} cy={pose === "piensa" ? 101 : 103} r="2.4" fill="#fff" />
            {pose === "saluda" ? (
              <path d="M116 107 Q124 100 132 107" stroke={TINTA} strokeWidth="4" fill="none" strokeLinecap="round" />
            ) : (
              <>
                <ellipse cx="124" cy="106" rx="7" ry="9" fill={TINTA} />
                <circle cx={pose === "piensa" ? 127 : 126} cy={pose === "piensa" ? 101 : 103} r="2.4" fill="#fff" />
              </>
            )}
          </>
        )}
        <ellipse cx="64" cy="124" rx="8" ry="4" fill={luz} opacity="0.55" />
        <ellipse cx="136" cy="124" rx="8" ry="4" fill={luz} opacity="0.55" />
      </g>
      {pose === "piensa" && <Pensamiento x={160} y={52} />}
    </svg>
  );
}

/** Equipo: bueyes lado a lado, unidos por el yugo. */
export function EquipoUno({ tonos, size = 96, className }: PropsEquipo) {
  return (
    <div className={`relative flex items-end ${className ?? ""}`} aria-label={`Yunta de ${tonos.length}`}>
      {tonos.map((t, i) => (
        <div key={i} style={{ marginLeft: i === 0 ? 0 : -size * 0.22 }}>
          <Uno pose="mano" tono={t} size={size} />
        </div>
      ))}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{ left: size * 0.12, right: size * 0.12, top: size * 0.27, height: size * 0.07, background: TINTA, boxShadow: "0 2px 0 rgba(255,255,255,0.25) inset" }}
      />
    </div>
  );
}
