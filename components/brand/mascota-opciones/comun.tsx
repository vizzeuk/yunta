// Piezas comunes de las opciones de mascota: tonos, brazos por pose y degradados de volumen.

export type Pose = "saluda" | "piensa" | "celebra" | "mano";
export type Tono = "azul" | "cielo" | "marino" | "hielo" | "noche";

// [luz, base, sombra, trazo sobre el cuerpo]
export const TONOS: Record<Tono, [string, string, string, string]> = {
  azul: ["#8fb3ff", "#2f6bff", "#1c44b8", "#ffffff"],
  cielo: ["#b5d6ff", "#4e9bff", "#1f62d0", "#ffffff"],
  marino: ["#6f85e0", "#2741b5", "#142f80", "#ffffff"],
  hielo: ["#ffffff", "#bcd0ff", "#7d9df0", "#2f6bff"],
  noche: ["#5d6787", "#222a45", "#0b0f1a", "#ffffff"],
};

export const TINTA = "#0b0f1a";

type Brazo = { d: string; mano: [number, number]; frente?: boolean };

// Hombros en (38,·) y (162,·) para un cuerpo de ~140 px de ancho centrado en x=100.
export const BRAZOS: Record<Pose, Brazo[]> = {
  saluda: [
    { d: "M40 124 Q24 142 28 164", mano: [28, 164] },
    { d: "M160 116 Q186 96 180 62", mano: [180, 62] },
  ],
  piensa: [
    { d: "M40 124 Q24 142 28 164", mano: [28, 164] },
    { d: "M160 130 Q170 162 134 156", mano: [134, 156], frente: true },
  ],
  celebra: [
    { d: "M40 112 Q14 92 24 58", mano: [24, 58] },
    { d: "M160 112 Q186 92 176 58", mano: [176, 58] },
  ],
  mano: [
    { d: "M40 124 Q20 138 8 150", mano: [8, 150] },
    { d: "M160 124 Q180 138 192 150", mano: [192, 150] },
  ],
};

export function Volumen({ id, tono }: { id: (n: string) => string; tono: Tono }) {
  const [luz, base, sombra] = TONOS[tono];
  return (
    <>
      <radialGradient id={id("cuerpo")} cx="70" cy="52" r="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor={luz} />
        <stop offset="45%" stopColor={base} />
        <stop offset="100%" stopColor={sombra} />
      </radialGradient>
      <linearGradient id={id("miembro")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={base} />
        <stop offset="100%" stopColor={sombra} />
      </linearGradient>
      <filter id={id("blur")} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <filter id={id("blur2")} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </>
  );
}

export function Piso({ id }: { id: (n: string) => string }) {
  return <ellipse cx="100" cy="212" rx="56" ry="7" fill={TINTA} opacity={0.14} filter={`url(#${id("blur2")})`} />;
}

export function Brazos({
  pose,
  tono,
  frente,
  manoAnillo,
}: {
  pose: Pose;
  tono: Tono;
  frente: boolean;
  manoAnillo?: boolean;
}) {
  const [, base, sombra] = TONOS[tono];
  return (
    <>
      {BRAZOS[pose]
        .filter((b) => !!b.frente === frente)
        .map((b, i) => (
          <g key={i}>
            <path d={b.d} stroke={sombra} strokeWidth={16} strokeLinecap="round" fill="none" />
            <path d={b.d} stroke={base} strokeWidth={11} strokeLinecap="round" fill="none" transform="translate(-1 -1.5)" />
            {manoAnillo ? (
              <circle cx={b.mano[0]} cy={b.mano[1]} r={9} stroke={sombra} strokeWidth={6.5} fill="none" />
            ) : (
              <circle cx={b.mano[0]} cy={b.mano[1]} r={10} fill={base} stroke={sombra} strokeWidth={2.5} />
            )}
          </g>
        ))}
    </>
  );
}

export function Piernas({ tono, y = 172 }: { tono: Tono; y?: number }) {
  const [, base, sombra] = TONOS[tono];
  return (
    <g>
      <path d={`M80 ${y} L78 200`} stroke={sombra} strokeWidth={17} strokeLinecap="round" />
      <path d={`M120 ${y} L122 200`} stroke={sombra} strokeWidth={17} strokeLinecap="round" />
      <path d={`M79 ${y} L77 198`} stroke={base} strokeWidth={11} strokeLinecap="round" />
      <path d={`M119 ${y} L121 198`} stroke={base} strokeWidth={11} strokeLinecap="round" />
    </g>
  );
}

/** Ojos y boca simples (tinta), centrados en (cx, cy). */
export function Cara({ pose, cx, cy, sep = 15, color = TINTA }: { pose: Pose; cx: number; cy: number; sep?: number; color?: string }) {
  const lx = cx - sep;
  const rx = cx + sep;
  if (pose === "celebra") {
    return (
      <g stroke={color} strokeWidth={5} strokeLinecap="round" fill="none">
        <path d={`M${lx - 7} ${cy + 2} Q${lx} ${cy - 8} ${lx + 7} ${cy + 2}`} />
        <path d={`M${rx - 7} ${cy + 2} Q${rx} ${cy - 8} ${rx + 7} ${cy + 2}`} />
        <path d={`M${cx - 10} ${cy + 14} Q${cx} ${cy + 28} ${cx + 10} ${cy + 14} Z`} fill={color} strokeLinejoin="round" />
      </g>
    );
  }
  const dy = pose === "piensa" ? -3 : 0;
  const dx = pose === "piensa" ? 3 : 0;
  return (
    <g>
      <ellipse cx={lx + dx} cy={cy + dy} rx={6} ry={8} fill={color} />
      <ellipse cx={rx + dx} cy={cy + dy} rx={6} ry={8} fill={color} />
      <circle cx={lx + dx + 2} cy={cy + dy - 3} r={2} fill="#fff" />
      <circle cx={rx + dx + 2} cy={cy + dy - 3} r={2} fill="#fff" />
      {pose === "piensa" ? (
        <path d={`M${cx - 6} ${cy + 19} Q${cx + 1} ${cy + 16} ${cx + 8} ${cy + 18}`} stroke={color} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      ) : (
        <path d={`M${cx - 9} ${cy + 15} Q${cx} ${cy + 24} ${cx + 9} ${cy + 15}`} stroke={color} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      )}
    </g>
  );
}
