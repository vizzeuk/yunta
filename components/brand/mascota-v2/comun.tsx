"use client";

// Piezas comunes de la segunda ronda de mascotas: props, ids de SVG, confeti y burbujas de pensamiento.
import { useId } from "react";
import { TONOS, TINTA, type Pose, type Tono } from "../mascota-opciones/comun";

export { TONOS, TINTA };
export type { Pose, Tono };

export type PropsMascota = {
  pose?: Pose;
  tono?: Tono;
  size?: number;
  className?: string;
  title?: string;
};

export type PropsEquipo = { tonos: Tono[]; size?: number; className?: string };

export function useIds() {
  const raw = useId().replace(/:/g, "");
  return (n: string) => `${raw}-${n}`;
}

export function Confeti({ tono }: { tono: Tono }) {
  const [luz, base] = TONOS[tono];
  const piezas: [number, number, number, string, "r" | "c"][] = [
    [22, 30, -20, base, "r"],
    [176, 26, 25, TINTA, "r"],
    [40, 62, 0, luz, "c"],
    [168, 64, 0, base, "c"],
    [100, 12, 40, TINTA, "r"],
    [146, 14, -35, luz, "r"],
    [58, 16, 0, TINTA, "c"],
  ];
  return (
    <g>
      {piezas.map(([x, y, rot, c, t], i) =>
        t === "r" ? (
          <rect key={i} x={x - 5} y={y - 2.5} width={10} height={5} rx={1.5} fill={c} transform={`rotate(${rot} ${x} ${y})`} />
        ) : (
          <circle key={i} cx={x} cy={y} r={3.6} fill={c} />
        ),
      )}
    </g>
  );
}

export function Pensamiento({ x, y, color = TINTA }: { x: number; y: number; color?: string }) {
  return (
    <g fill={color}>
      <circle cx={x} cy={y} r={3} opacity={0.35} />
      <circle cx={x + 9} cy={y - 10} r={4.5} opacity={0.55} />
      <circle cx={x + 22} cy={y - 22} r={6.5} opacity={0.85} />
    </g>
  );
}
