import { OpcionA } from "@/components/brand/mascota-opciones/OpcionA";
import { OpcionB } from "@/components/brand/mascota-opciones/OpcionB";
import { OpcionC } from "@/components/brand/mascota-opciones/OpcionC";

// Página temporal para comparar las opciones de mascota (no se enlaza en el producto).
const POSES = ["saluda", "piensa", "celebra"] as const;
const OPCIONES = [
  { n: "A · Anillo", C: OpcionA },
  { n: "B · Manos-anillo", C: OpcionB },
  { n: "C · Ícono vivo", C: OpcionC },
];

export default function Mascota() {
  return (
    <main id="lamina" style={{ background: "#f4f6fb", padding: 32, display: "grid", gap: 24, width: 1440 }}>
      {OPCIONES.map(({ n, C }) => (
        <section key={n} style={{ display: "flex", alignItems: "center", gap: 36, background: "#fff", borderRadius: 24, padding: "20px 32px" }}>
          <h2 style={{ width: 180, font: "600 22px system-ui", color: "#0b0f1a" }}>{n}</h2>
          {POSES.map((p) => (
            <C key={p} pose={p} size={170} />
          ))}
          <div style={{ background: "#2f6bff", borderRadius: 20, padding: 12, display: "flex", gap: 8 }}>
            <C pose="mano" tono="hielo" size={110} />
            <C pose="mano" tono="noche" size={110} />
            <C pose="mano" tono="azul" size={110} />
          </div>
        </section>
      ))}
    </main>
  );
}
