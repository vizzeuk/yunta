"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, MessageCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useTextos } from "@/lib/i18n-app";
import { Yunti, YuntisDeLaMano, type YuntiTono } from "@/components/brand/Yunti";
import { Cabecera, Estado } from "@/components/app/Cabecera";
import { useSesion } from "@/components/app/useSesion";
import { AVATAR, ROLES, linkSeguro, type FeedItem, type Perfil, type Privado } from "@/components/app/tipos";

type Miembro = { perfil: Perfil; privado: Privado | null; joined_at: string };
type Equipo = { id: string; nombre: string; miembros: Miembro[] };

const TONOS: YuntiTono[] = ["azul", "marino", "cielo", "hielo", "noche"];

/** Las 3 convocatorias del feed con más tags en común con el equipo (intereses + roles). Sin LLM. */
function mejores(feed: FeedItem[], perfiles: Perfil[]) {
  const tags = new Set<string>();
  perfiles.forEach((p) => {
    p.intereses.forEach((i) => tags.add(i));
    tags.add(p.rol);
  });
  return feed
    .filter((f) => f.tipo !== "noticia")
    .map((f) => ({ f, comunes: f.tags.filter((x) => tags.has(x)) }))
    .filter((x) => x.comunes.length > 0)
    .sort((a, b) => b.comunes.length - a.comunes.length || a.f.titulo.localeCompare(b.f.titulo))
    .slice(0, 3);
}

export default function MiEquipo() {
  const { t, lang, setLang } = useTextos();
  const sesion = useSesion();
  const [equipo, setEquipo] = useState<Equipo | null>(null);
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [carga, setCarga] = useState<"cargando" | "lista" | "error">("cargando");
  const [teamId, setTeamId] = useState<string | null>(null);
  const uid = sesion.uid;

  const cargar = useCallback(async () => {
    const supabase = createClient();
    const [tid, f] = await Promise.all([
      supabase.rpc("my_team_id"),
      supabase.from("feed_items").select("id,tipo,titulo,organizacion,url,fecha_cierre,tags,resumen"),
    ]);
    if (tid.error || f.error) {
      setCarga("error");
      return;
    }
    setFeed((f.data as FeedItem[]) ?? []);
    const id = (tid.data as string | null) ?? null;
    setTeamId(id);
    if (!id) {
      setEquipo(null);
      setCarga("lista");
      return;
    }
    const [tm, team] = await Promise.all([
      supabase.from("team_members").select("profile_id, joined_at").eq("team_id", id).order("joined_at"),
      supabase.from("teams").select("id, nombre").eq("id", id).maybeSingle(),
    ]);
    const ids = ((tm.data as { profile_id: string; joined_at: string }[]) ?? []).map((x) => x.profile_id);
    const [ps, priv] = await Promise.all([
      supabase.from("profiles").select("*").in("id", ids),
      // RLS: el contacto de mis compañeros de equipo está desbloqueado (is_unlocked).
      supabase.from("profile_private").select("*").in("profile_id", ids),
    ]);
    if (tm.error || team.error || ps.error) {
      setCarga("error");
      return;
    }
    const perfiles = new Map(((ps.data as Perfil[]) ?? []).map((p) => [p.id, p]));
    const privados = new Map(((priv.data as Privado[]) ?? []).map((p) => [p.profile_id, p]));
    setEquipo({
      id,
      nombre: (team.data as { nombre: string } | null)?.nombre ?? "",
      miembros: ((tm.data as { profile_id: string; joined_at: string }[]) ?? [])
        .filter((x) => perfiles.has(x.profile_id))
        .map((x) => ({ perfil: perfiles.get(x.profile_id)!, privado: privados.get(x.profile_id) ?? null, joined_at: x.joined_at })),
    });
    setCarga("lista");
  }, []);

  useEffect(() => {
    if (sesion.estado !== "lista" || !uid) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial
    void cargar();
  }, [sesion.estado, uid, cargar]);

  // Realtime: alguien se suma (o nace mi equipo) y la lista se actualiza sola.
  useEffect(() => {
    if (sesion.estado !== "lista" || !uid) return;
    const supabase = createClient();
    const canal = supabase
      .channel(`equipo-${uid}`)
      .on(
        "postgres_changes",
        teamId
          ? { event: "*", schema: "public", table: "team_members", filter: `team_id=eq.${teamId}` }
          : { event: "INSERT", schema: "public", table: "team_members", filter: `profile_id=eq.${uid}` },
        () => void cargar(),
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(canal);
    };
  }, [sesion.estado, uid, teamId, cargar]);

  const contenido = () => {
    if (sesion.estado === "cargando" || (carga === "cargando" && sesion.estado === "lista")) {
      return (
        <Estado texto={t.equipo.cargando}>
          <Yunti pose="saluda" size={100} />
        </Estado>
      );
    }
    if (sesion.estado === "error" || carga === "error") {
      return (
        <Estado texto={t.equipo.error} accion={t.comun.reintentar} onAccion={() => (sesion.estado === "error" ? sesion.recargar() : void cargar())}>
          <Yunti pose="piensa" size={100} />
        </Estado>
      );
    }

    const yo = sesion.perfil;
    const perfiles = equipo ? equipo.miembros.map((m) => m.perfil) : yo ? [yo] : [];
    const top = mejores(feed, perfiles);
    const presentes = new Set(perfiles.map((p) => p.rol));
    const faltan = ROLES.filter((r) => !presentes.has(r));

    return (
      <div className="mx-auto w-full max-w-[480px] px-4 pb-10 pt-4">
        {!equipo ? (
          <section className="flex flex-col items-center gap-3 rounded-[28px] bg-white px-6 py-10 text-center shadow-card ring-1 ring-black/5">
            <Yunti pose="piensa" size={104} />
            <h1 className="titulo text-[26px]">{t.equipo.vacio.t}</h1>
            <p className="max-w-[300px] text-[15px] leading-snug text-gris-600">{t.equipo.vacio.p}</p>
            <Link
              href={yo ? "/descubrir" : "/empezar"}
              className="mt-2 rounded-2xl bg-azul px-5 py-3.5 text-[15.5px] font-bold text-white shadow-card"
            >
              {t.equipo.irDescubrir}
            </Link>
          </section>
        ) : (
          <section>
            <div className="flex items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 font-mono text-[11px] text-azul">
                  <span className="latido size-1.5 rounded-full bg-azul" /> {t.equipo.vivo}
                </p>
                <h1 className="titulo mt-1 text-[28px]">{equipo.nombre}</h1>
              </div>
              <span className="shrink-0 rounded-full bg-azul px-3 py-1 font-display text-[15px] font-black text-white">
                {t.equipo.miembros(equipo.miembros.length)}
              </span>
            </div>

            <div className="mt-4 flex justify-center overflow-hidden rounded-[28px] bg-azul-50 px-3 pb-3 pt-5 ring-1 ring-azul/10">
              <YuntisDeLaMano tonos={equipo.miembros.map((_, i) => TONOS[i % TONOS.length])} size={equipo.miembros.length > 3 ? 64 : 84} />
            </div>

            <ul className="mt-4 space-y-2.5">
              <AnimatePresence initial={false}>
                {equipo.miembros.map((m) => {
                  const link = linkSeguro(m.privado?.link);
                  const esYo = m.perfil.id === uid;
                  return (
                    <motion.li
                      key={m.perfil.id}
                      layout
                      initial={{ opacity: 0, y: 16, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="rounded-[22px] bg-white p-4 shadow-card ring-1 ring-black/5"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`grid size-11 shrink-0 place-items-center rounded-2xl font-display text-[19px] font-black ${AVATAR[m.perfil.rol]}`}>
                          {m.perfil.nombre.slice(0, 1).toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="flex items-center gap-2">
                            <span className="truncate font-display text-[18px] font-black tracking-tight">{m.perfil.nombre}</span>
                            {esYo && <span className="font-sans text-[12px] font-semibold text-gris-600">({t.equipo.tu})</span>}
                            {m.perfil.es_respaldo && (
                              <span className="shrink-0 rounded-md bg-gris-100 px-1.5 py-0.5 font-mono text-[10px] text-gris-600">
                                {t.comun.ejemplo}
                              </span>
                            )}
                          </p>
                          <p className="text-[13px] text-gris-600">
                            {t.rol[m.perfil.rol]} · {t.ded[m.perfil.dedicacion]}
                          </p>
                        </div>
                      </div>
                      {!esYo && (link || m.privado?.contacto) && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {link && (
                            <a
                              href={link}
                              target="_blank"
                              rel="noopener noreferrer nofollow"
                              className="flex max-w-full items-center gap-1.5 rounded-xl bg-azul-50 px-2.5 py-1.5 text-[13px] font-semibold text-azul-700 ring-1 ring-azul/15"
                            >
                              <ExternalLink className="size-3.5 shrink-0" strokeWidth={2.4} />
                              <span className="truncate">{link.replace(/^https?:\/\//, "")}</span>
                            </a>
                          )}
                          {m.privado?.contacto && (
                            <span className="flex max-w-full items-center gap-1.5 rounded-xl bg-gris-100 px-2.5 py-1.5 text-[13px] font-semibold">
                              <MessageCircle className="size-3.5 shrink-0 text-gris-700" strokeWidth={2.4} />
                              <span className="[overflow-wrap:anywhere]">{m.privado.contacto}</span>
                            </span>
                          )}
                        </div>
                      )}
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>

            <div className="mt-4 rounded-2xl bg-gris-100 p-4">
              <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-gris-600">{t.equipo.falta}</h2>
              {faltan.length ? (
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {faltan.map((r) => (
                    <li key={r} className="rounded-xl bg-white px-2.5 py-1 text-[13.5px] font-semibold ring-1 ring-gris-200">
                      {t.rol[r]}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1.5 text-[14px]">{t.equipo.completo}</p>
              )}
            </div>
          </section>
        )}

        <section className="mt-8">
          <h2 className="titulo text-[22px]">{equipo ? t.equipo.convocatorias : t.equipo.convocatoriasYo}</h2>
          {top.length === 0 ? (
            <p className="mt-3 text-[14.5px] text-gris-600">{t.equipo.sinFeed}</p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {top.map(({ f, comunes }) => {
                const url = linkSeguro(f.url);
                return (
                  <li key={f.id} className="rounded-[22px] bg-white p-4 shadow-card ring-1 ring-black/5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-mono text-[10.5px] uppercase text-azul">
                          {t.equipo.tipo[f.tipo] ?? f.tipo}
                          {f.organizacion ? ` · ${f.organizacion}` : ""}
                        </p>
                        <h3 className="mt-1 text-[15.5px] font-bold leading-snug">{f.titulo}</h3>
                      </div>
                      {url && (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${t.equipo.verMas}: ${f.titulo}`}
                          className="grid size-9 shrink-0 place-items-center rounded-xl bg-azul-50 text-azul ring-1 ring-azul/15"
                        >
                          <ArrowUpRight className="size-4.5" strokeWidth={2.6} />
                        </a>
                      )}
                    </div>
                    {f.resumen && <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-snug text-gris-700">{f.resumen}</p>}
                    <p className="mt-2 text-[12.5px] font-semibold text-azul-700">
                      {t.equipo.calza(comunes.map((c) => t.interes[c] ?? t.rol[c] ?? c).join(", "))}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    );
  };

  return (
    <div className="puntos flex min-h-dvh flex-1 flex-col">
      <Cabecera t={t} lang={lang} setLang={setLang} />
      <main className="flex flex-1 flex-col">{contenido()}</main>
    </div>
  );
}
