"use client";

import { useI18n, type Lang } from "@/lib/i18n";

/** Selector ES ⇄ EN del header. */
export function Idioma() {
  const { lang, setLang } = useI18n();
  return (
    <div
      role="group"
      aria-label="Idioma / Language"
      className="flex items-center rounded-full bg-white/12 p-1 text-[12.5px] font-bold ring-1 ring-white/25"
    >
      {(["es", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 uppercase transition ${
            lang === l ? "bg-white text-azul shadow-sm" : "text-white/80 hover:text-white"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
