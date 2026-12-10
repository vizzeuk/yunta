import { ImageResponse } from "next/og";

export const alt = "Yunta · Encuentra a tu yunta para construir";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const nudo = (s: number) => (
  <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
    <path d="M8 24 A10 10 0 0 1 28 24" stroke="#fff" strokeWidth="5.6" strokeLinecap="round" />
    <circle cx="30" cy="24" r="10" stroke="#2f6bff" strokeWidth="9.6" />
    <circle cx="30" cy="24" r="10" stroke="#fff" strokeWidth="5.6" />
    <path d="M28 24 A10 10 0 0 1 8 24" stroke="#2f6bff" strokeWidth="9.6" />
    <path d="M28 24 A10 10 0 0 1 8 24" stroke="#fff" strokeWidth="5.6" strokeLinecap="round" />
  </svg>
);

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#2f6bff",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1.5px, transparent 1.5px)",
          backgroundSize: "22px 22px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {nudo(72)}
          <span style={{ fontSize: 60, fontWeight: 800, letterSpacing: -2 }}>yunta</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>La idea puede cambiar.</span>
          <span style={{ fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: "#cddcff" }}>
            Tu yunta, no.
          </span>
        </div>
        <span style={{ fontSize: 30, opacity: 0.85 }}>
          Ficha con IA · match mutuo · equipos de 2 a 5 · Supabase
        </span>
      </div>
    ),
    size,
  );
}
