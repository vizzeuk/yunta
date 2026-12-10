"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, MessageCircle, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { TEXTOS } from "@/lib/i18n-app";
import { Yunti } from "@/components/brand/Yunti";
import { Nudo } from "@/components/brand/Logo";
import { AVATAR, linkSeguro, type Match, type Perfil, type Privado } from "./tipos";

type Detalle = {
  otro: Perfil | null;
  privado: Privado | null;
  equipo: { nombre: string; n: number } | null;
};

/** Pantalla de match: Yunti celebra y aparece el contacto que la base acaba de liberar. */
export function Celebracion({
  match,
  uid,
  t,
  onCerrar,
}: {
  match: Match;
  uid: string;
  t: (typeof TEXTOS)["es"];
  onCerrar: () => void;
}) {
  const [d, setD] = useState<Detalle | null>(null);
  const otroId = match.profile_a === uid ? match.profile_b : match.profile_a;

  useEffect(() => {
    let vivo = true;
    const supabase = createClient();
    (async () => {
      const [p, priv, eq] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", otroId).maybeSingle(),
        // RLS (is_unlocked): sin match esta consulta vuelve vacía.
        supabase.from("profile_private").select("*").eq("profile_id", otroId).maybeSingle(),
        match.team_id
          ? supabase.from("teams").select("nombre, team_members(profile_id)").eq("id", match.team_id).maybeSingle()
          : Promise.resolve({ data: null }),
      ]);
      if (!vivo) return;
      const e = eq.data as { nombre: string; team_members: { profile_id: string }[] } | null;
      setD({
        otro: (p.data as Perfil) ?? null,
        privado: (priv.data as Privado) ?? null,
        equipo: e ? { nombre: e.nombre, n: e.team_members.length } : null,
      });
    })();
    return () => {
      vivo = false;
    };
  }, [otroId, match.team_id]);

  const nombre = d?.otro?.nombre ?? "…";
  const link = linkSeguro(d?.privado?.link);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t.match.t}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="puntos-claros fixed inset-0 z-50 flex flex-col items-center overflow-y-auto bg-azul px-5 pb-8 pt-10 text-white"
    >
      <motion.div
        initial={{ scale: 0.3, rotate: -12, y: 40 }}
        animate={{ scale: 1, rotate: 0, y: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 11 }}
        className="flex items-end"
      >
        <Yunti pose="celebra" tono="hielo" size={112} />
        <span className="-ml-3 mb-14 grid size-12 place-items-center rounded-2xl bg-white/15">
          <Nudo size={36} fondo="var(--azul)" />
        </span>
        <div className="-ml-3">
          <Yunti pose="celebra" tono="marino" size={112} />
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="titulo mt-4 text-center text-[44px]"
      >
        {t.match.t}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-2 max-w-[340px] text-center text-[16px] leading-snug text-white/85"
      >
        {t.match.p(nombre)}
      </motion.p>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 220, damping: 24 }}
        className="mt-6 w-full max-w-[400px] rounded-[24px] bg-white p-5 text-tinta shadow-float"
      >
        {d?.otro ? (
          <div className="flex items-center gap-3">
            <span className={`grid size-12 shrink-0 place-items-center rounded-2xl font-display text-[21px] font-black ${AVATAR[d.otro.rol]}`}>
              {d.otro.nombre.slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-2">
                <span className="truncate font-display text-[21px] font-black tracking-tight">{d.otro.nombre}</span>
                {d.otro.es_respaldo && (
                  <span className="shrink-0 rounded-md bg-gris-100 px-1.5 py-0.5 font-mono text-[10px] text-gris-600">
                    {t.comun.ejemplo}
                  </span>
                )}
              </p>
              <p className="text-[13px] text-gris-600">
                {t.rol[d.otro.rol]} · {t.ded[d.otro.dedicacion]}
              </p>
            </div>
          </div>
        ) : (
          <div className="h-12 animate-pulse rounded-2xl bg-gris-100" />
        )}

        <h2 className="mt-4 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gris-600">{t.match.contacto}</h2>
        {d === null ? (
          <div className="mt-2 h-10 animate-pulse rounded-xl bg-gris-100" />
        ) : link || d.privado?.contacto ? (
          <ul className="mt-2 space-y-2">
            {link && (
              <li>
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-center gap-2 rounded-xl bg-azul-50 px-3 py-2.5 text-[14.5px] font-semibold text-azul-700 ring-1 ring-azul/15"
                >
                  <ExternalLink className="size-4 shrink-0" strokeWidth={2.4} />
                  <span className="truncate">{link.replace(/^https?:\/\//, "")}</span>
                </a>
              </li>
            )}
            {d.privado?.contacto && (
              <li className="flex items-center gap-2 rounded-xl bg-gris-100 px-3 py-2.5 text-[14.5px] font-semibold">
                <MessageCircle className="size-4 shrink-0 text-gris-700" strokeWidth={2.4} />
                <span className="[overflow-wrap:anywhere]">{d.privado.contacto}</span>
              </li>
            )}
          </ul>
        ) : (
          <p className="mt-2 text-[14px] text-gris-600">{t.match.sinContacto}</p>
        )}

        {d && (
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-gris-100 px-3 py-2.5 text-[13.5px] leading-snug text-gris-700">
            <Users className="mt-0.5 size-4 shrink-0" strokeWidth={2.4} />
            {d.equipo ? (
              <span>
                <b className="text-tinta">{d.equipo.n <= 2 ? t.match.nace : t.match.suma}:</b> {d.equipo.nombre} ·{" "}
                {d.equipo.n} / 5
              </span>
            ) : (
              <span>{t.match.lleno}</span>
            )}
          </p>
        )}
      </motion.section>

      <div className="mt-6 flex w-full max-w-[400px] flex-col gap-2.5">
        <Link
          href="/equipo"
          className="flex items-center justify-center rounded-2xl bg-white px-5 py-4 text-[16.5px] font-bold text-azul shadow-card active:scale-[0.98]"
        >
          {t.match.verEquipo}
        </Link>
        <button
          type="button"
          onClick={onCerrar}
          className="rounded-2xl px-5 py-3.5 text-[15.5px] font-semibold text-white ring-1 ring-white/40 active:scale-[0.98]"
        >
          {t.match.seguir}
        </button>
      </div>
    </motion.div>
  );
}
