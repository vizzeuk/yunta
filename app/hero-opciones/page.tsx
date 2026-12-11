import type { Metadata } from "next";
import { Vista } from "./Vista";

// Vista previa interna: las opciones del componente del hero, una debajo de otra, con datos en vivo.
export const metadata: Metadata = {
  title: "Opciones del hero · Yunta",
  robots: { index: false, follow: false },
};

export default function HeroOpciones() {
  return <Vista />;
}
