// Logo de Yunta: dos anillos redondeados entrelazados (yunta = dos que se unen).
// `color` es el trazo y `fondo` el color que hay detrás (dibuja el corte del cruce).

type NudoProps = {
  size?: number;
  color?: string;
  fondo?: string;
  className?: string;
  title?: string;
};

// viewBox 48: anillo A centrado en (18,24), anillo B en (30,24), radio 10.
// Cruces en (24,16) (B pasa por encima) y (24,32) (A pasa por encima).
export function Nudo({ size = 32, color = "#fff", fondo = "var(--azul)", className, title }: NudoProps) {
  const sw = 5.6;
  const corte = sw + 4;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M8 24 A10 10 0 0 1 28 24" stroke={color} strokeWidth={sw} strokeLinecap="round" />
      <circle cx="30" cy="24" r="10" stroke={fondo} strokeWidth={corte} />
      <circle cx="30" cy="24" r="10" stroke={color} strokeWidth={sw} />
      <path d="M28 24 A10 10 0 0 1 8 24" stroke={fondo} strokeWidth={corte} />
      <path d="M28 24 A10 10 0 0 1 8 24" stroke={color} strokeWidth={sw} strokeLinecap="round" />
    </svg>
  );
}

/** Ícono de app: nudo blanco sobre cuadrado azul redondeado. */
export function LogoIcono({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <span
      className={`inline-grid place-items-center bg-azul shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)] ${className ?? ""}`}
      style={{ width: size, height: size, borderRadius: size * 0.3 }}
    >
      <Nudo size={size * 0.78} />
    </span>
  );
}

/** Marca completa: ícono + "yunta". */
export function Logo({
  size = 34,
  tono = "oscuro",
  className,
}: {
  size?: number;
  tono?: "oscuro" | "claro";
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      {tono === "claro" ? (
        <Nudo size={size} color="#fff" fondo="var(--azul)" title="Yunta" />
      ) : (
        <LogoIcono size={size} />
      )}
      <span
        className={`titulo ${tono === "claro" ? "text-white" : "text-tinta"}`}
        style={{ fontSize: size * 0.82, letterSpacing: "-0.04em", lineHeight: 1 }}
      >
        yunta
      </span>
    </span>
  );
}
