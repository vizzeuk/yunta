"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import type { LangApp, TEXTOS } from "@/lib/i18n-app";

type Props = {
  t: (typeof TEXTOS)["es"];
  lang: LangApp;
  setLang: (l: LangApp) => void;
  conNav?: boolean;
};

export function Cabecera({ t, lang, setLang, conNav = true }: Props) {
  const ruta = usePathname();
  const items = [
    { href: "/descubrir", label: t.nav.descubrir },
    { href: "/equipo", label: t.nav.equipo },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-gris-200/70 bg-fondo/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[480px] items-center justify-between gap-3 px-4">
        <Link href="/" aria-label="Yunta, ir a la portada">
          <Logo size={26} />
        </Link>
        <div className="flex items-center gap-1.5">
          {conNav &&
            items.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className={`rounded-xl px-2.5 py-1.5 text-[13.5px] font-semibold transition ${
                  ruta === i.href ? "bg-azul text-white" : "text-gris-700 hover:bg-gris-100"
                }`}
              >
                {i.label}
              </Link>
            ))}
          <button
            type="button"
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="ml-1 rounded-lg px-2 py-1 font-mono text-[11.5px] font-medium text-gris-600 ring-1 ring-gris-300 hover:bg-white"
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a español"}
          >
            {lang === "es" ? "EN" : "ES"}
          </button>
        </div>
      </div>
    </header>
  );
}

/** Pantalla de carga / error a pantalla completa, con Yunti. */
export function Estado({
  texto,
  accion,
  onAccion,
  children,
}: {
  texto: string;
  accion?: string;
  onAccion?: () => void;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      {children}
      <p className="max-w-[320px] text-[15.5px] leading-snug text-gris-700">{texto}</p>
      {accion && onAccion && (
        <button
          type="button"
          onClick={onAccion}
          className="rounded-2xl bg-azul px-5 py-3 text-[15px] font-bold text-white shadow-card active:scale-[0.98]"
        >
          {accion}
        </button>
      )}
    </div>
  );
}
