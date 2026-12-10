"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { Check, Heart, TriangleAlert, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useTextos } from "@/lib/i18n-app";
import { Yunti } from "@/components/brand/Yunti";
import { Cabecera, Estado } from "@/components/app/Cabecera";
import { FichaFounder } from "@/components/app/FichaFounder";
import { Celebracion } from "@/components/app/Celebracion";
import { useSesion } from "@/components/app/useSesion";
import { razones } from "@/components/app/razones";
import type { Ficha, Match, Perfil } from "@/components/app/tipos";

type Carta = { perfil: Perfil; ficha: Ficha | null };
type Dir = "like" | "pass";

export default function Descubrir() {
  const { t, lang, setLang } = useTextos();
  const sesion = useSesion();
  const router = useRouter();
  const [mazo, setMazo] = useState<Carta[]>([]);
  const [carga, setCarga] = useState<"cargando" | "lista" | "error">("cargando");
  const [salida, setSalida] = useState<Dir>("like");
  const [errorSwipe, setErrorSwipe] = useState(false);
  const [cola, setCola] = useState<Match[]>([]);
  const [nMatches, setNMatches] = useState(0);
  const [nLikes, setNLikes] = useState(0);
  const vistos = useRef<Set<string>>(new Set());
  const conocidos = useRef<Set<string> | null>(null);
  const uid = sesion.uid;

  // Sin ficha no hay mazo: primero /empezar.
  useEffect(() => {
    if (sesion.estado === "lista" && !sesion.perfil) router.replace("/empezar");
  }, [sesion.estado, sesion.perfil, router]);

  const rellenar = useCallback(async () => {
    const supabase = createClient();
    const c = await supabase.rpc("candidatos", { k: 10 });
    if (c.error) {
      setCarga((x) => (x === "lista" ? x : "error"));
      return;
    }
    const perfiles = ((c.data as Perfil[]) ?? []).filter((p) => !vistos.current.has(p.id));
    const ids = perfiles.map((p) => p.id);
    const f = ids.length
      ? await supabase.from("founder_cards").select("*").in("profile_id", ids)
      : { data: [] as Ficha[] };
    const fichas = new Map(((f.data as Ficha[]) ?? []).map((x) => [x.profile_id, x]));
    setMazo((m) => {
      const ya = new Set(m.map((x) => x.perfil.id));
      return [...m, ...perfiles.filter((p) => !ya.has(p.id)).map((p) => ({ perfil: p, ficha: fichas.get(p.id) ?? null }))];
    });
    setCarga("lista");
  }, []);

  // Revisa mis matches: los nuevos se celebran (respaldo del Realtime por si se pierde un evento).
  const revisarMatches = useCallback(async () => {
    const supabase = createClient();
    const [m, s] = await Promise.all([
      supabase.from("matches").select("*").order("created_at", { ascending: true }),
      supabase.from("swipes").select("target_id", { count: "exact", head: true }).eq("direccion", "like"),
    ]);
    if (m.error) return;
    const lista = (m.data as Match[]) ?? [];
    setNMatches(lista.length);
    if (typeof s.count === "number") setNLikes(s.count);
    if (conocidos.current === null) {
      conocidos.current = new Set(lista.map((x) => x.id));
      return;
    }
    const nuevos = lista.filter((x) => !conocidos.current!.has(x.id));
    nuevos.forEach((x) => conocidos.current!.add(x.id));
    if (nuevos.length) setCola((c) => [...c, ...nuevos]);
  }, []);

  useEffect(() => {
    if (sesion.estado !== "lista" || !sesion.perfil || !uid) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial del mazo
    void rellenar();
    void revisarMatches();

    // Realtime: la base crea el match (trigger on_swipe) y RLS solo me entrega los míos.
    const supabase = createClient();
    const canal = supabase
      .channel(`matches-${uid}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "matches" }, (payload: { new: unknown }) => {
        const m = payload.new as Match;
        if (m.profile_a !== uid && m.profile_b !== uid) return;
        if (conocidos.current?.has(m.id)) return;
        conocidos.current?.add(m.id);
        setNMatches((n) => n + 1);
        setCola((c) => [...c, m]);
      })
      .subscribe();
    const poll = setInterval(() => void revisarMatches(), 12000);
    return () => {
      clearInterval(poll);
      void supabase.removeChannel(canal);
    };
  }, [sesion.estado, sesion.perfil, uid, rellenar, revisarMatches]);

  async function decidir(dir: Dir) {
    const top = mazo[0];
    if (!top || !uid) return;
    setErrorSwipe(false);
    setSalida(dir);
    vistos.current.add(top.perfil.id);
    setMazo((m) => m.slice(1));
    const r = await createClient()
      .from("swipes")
      .upsert({ swiper_id: uid, target_id: top.perfil.id, direccion: dir }, { onConflict: "swiper_id,target_id", ignoreDuplicates: true });
    if (r.error) {
      setErrorSwipe(true);
      vistos.current.delete(top.perfil.id);
      setMazo((m) => [top, ...m]);
      return;
    }
    if (dir === "like") setNLikes((n) => n + 1);
    if (mazo.length <= 4) void rellenar();
  }

  // ---- estados
  if (sesion.estado === "cargando" || (sesion.estado === "lista" && !sesion.perfil)) {
    return (
      <Marco t={t} lang={lang} setLang={setLang}>
        <Estado texto={sesion.estado === "cargando" ? t.comun.entrando : t.descubrir.sinPerfil}>
          <Yunti pose="saluda" size={110} />
        </Estado>
      </Marco>
    );
  }
  if (sesion.estado === "error") {
    return (
      <Marco t={t} lang={lang} setLang={setLang}>
        <Estado texto={t.comun.errorSesion} accion={t.comun.reintentar} onAccion={sesion.recargar}>
          <Yunti pose="piensa" size={110} />
        </Estado>
      </Marco>
    );
  }

  const yo = sesion.perfil!;
  const pendientes = Math.max(0, nLikes - nMatches);
  const visibles = mazo.slice(0, 2);

  return (
    <Marco t={t} lang={lang} setLang={setLang}>
      <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-4 pb-6 pt-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="titulo text-[30px]">{t.descubrir.t}</h1>
          <div className="flex items-center gap-2 text-[12.5px] font-semibold">
            {pendientes > 0 && (
              <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-gris-700 ring-1 ring-gris-200">
                <span className="latido size-1.5 rounded-full bg-azul" />
                {t.descubrir.esperando(pendientes)}
              </span>
            )}
            {nMatches > 0 && (
              <Link href="/equipo" className="rounded-full bg-azul px-2.5 py-1 text-white">
                {t.descubrir.matches(nMatches)}
              </Link>
            )}
          </div>
        </div>

        <div className="relative mt-4 h-[540px]">
          {carga === "cargando" && mazo.length === 0 && (
            <Estado texto={t.descubrir.cargando}>
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.2 }}>
                <Yunti pose="piensa" size={100} />
              </motion.div>
            </Estado>
          )}
          {carga === "error" && mazo.length === 0 && (
            <Estado texto={t.descubrir.error} accion={t.descubrir.recargar} onAccion={() => void rellenar()}>
              <Yunti pose="piensa" size={100} />
            </Estado>
          )}
          {carga === "lista" && mazo.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <Yunti pose="saluda" size={110} />
              <h2 className="titulo text-[24px]">{t.descubrir.vacio.t}</h2>
              <p className="max-w-[300px] text-[15px] text-gris-600">{t.descubrir.vacio.p}</p>
              <button
                type="button"
                onClick={() => void rellenar()}
                className="mt-2 rounded-2xl bg-azul px-5 py-3 text-[15px] font-bold text-white shadow-card"
              >
                {t.descubrir.recargar}
              </button>
            </div>
          )}

          <AnimatePresence custom={salida} initial={false}>
            {visibles
              .slice()
              .reverse()
              .map((c) => {
                const arriba = c === visibles[0];
                return (
                  <CartaSwipe
                    key={c.perfil.id}
                    carta={c}
                    yo={yo}
                    t={t}
                    arriba={arriba}
                    onDecidir={decidir}
                  />
                );
              })}
          </AnimatePresence>
        </div>

        {errorSwipe && (
          <p role="alert" className="mt-2 text-center text-[13.5px] text-tinta">
            {t.descubrir.errorSwipe}
          </p>
        )}

        {mazo.length > 0 && (
          <div className="mt-4 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => void decidir("pass")}
              aria-label={t.descubrir.passAria}
              className="grid size-16 place-items-center rounded-full bg-white text-gris-700 shadow-card ring-1 ring-gris-300 transition active:scale-90"
            >
              <X className="size-7" strokeWidth={2.6} />
            </button>
            <button
              type="button"
              onClick={() => void decidir("like")}
              aria-label={t.descubrir.likeAria}
              className="grid size-[72px] place-items-center rounded-full bg-azul text-white shadow-float transition active:scale-90"
            >
              <Heart className="size-8" strokeWidth={2.4} fill="currentColor" />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {cola[0] && uid && (
          <Celebracion key={cola[0].id} match={cola[0]} uid={uid} t={t} onCerrar={() => setCola((c) => c.slice(1))} />
        )}
      </AnimatePresence>
    </Marco>
  );
}

function CartaSwipe({
  carta,
  yo,
  t,
  arriba,
  onDecidir,
}: {
  carta: Carta;
  yo: Perfil;
  t: ReturnType<typeof useTextos>["t"];
  arriba: boolean;
  onDecidir: (d: Dir) => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-14, 14]);
  const likeOp = useTransform(x, [30, 120], [0, 1]);
  const passOp = useTransform(x, [-120, -30], [1, 0]);
  const { porQue, choque } = razones(yo, carta.perfil, t);

  const alSoltar = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 110 || info.velocity.x > 600) onDecidir("like");
    else if (info.offset.x < -110 || info.velocity.x < -600) onDecidir("pass");
  };

  return (
    <motion.div
      className="absolute inset-x-0 top-0 touch-pan-y"
      style={{ x, rotate, zIndex: arriba ? 10 : 5 }}
      drag={arriba ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.7}
      onDragEnd={alSoltar}
      initial={{ scale: 0.94, y: 16, opacity: 0 }}
      animate={{ scale: arriba ? 1 : 0.95, y: arriba ? 0 : 14, opacity: 1 }}
      variants={{
        salir: (dir: Dir) => ({
          x: dir === "like" ? 480 : -480,
          rotate: dir === "like" ? 18 : -18,
          opacity: 0,
          transition: { duration: 0.35, ease: "easeIn" },
        }),
      }}
      exit="salir"
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
    >
      <FichaFounder
        perfil={carta.perfil}
        ficha={carta.ficha}
        t={t}
        compacta
        extra={
          <div className="mt-4 space-y-2.5">
            <div className="rounded-2xl bg-azul-50 p-3.5 ring-1 ring-azul/10">
              <h4 className="flex items-center gap-2 text-[12.5px] font-bold text-azul-700">
                <Check className="size-4" strokeWidth={3} /> {t.descubrir.calzan}
              </h4>
              <ul className="mt-1 space-y-0.5 text-[13.5px] leading-snug text-tinta">
                {porQue.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-gris-100 p-3.5">
              <h4 className="flex items-center gap-2 text-[12.5px] font-bold text-tinta">
                <TriangleAlert className="size-4" strokeWidth={2.4} /> {t.descubrir.choque}
              </h4>
              <p className="mt-1 text-[13.5px] leading-snug text-gris-700">{choque}</p>
            </div>
            <p className="line-clamp-2 text-[13px] italic text-gris-600">“{carta.perfil.frase}”</p>
          </div>
        }
      />
      {arriba && (
        <>
          <motion.span
            style={{ opacity: likeOp }}
            className="pointer-events-none absolute left-5 top-6 rotate-[-10deg] rounded-xl border-[3px] border-azul bg-white/90 px-3 py-1 font-display text-[19px] font-black uppercase text-azul"
          >
            {t.descubrir.like}
          </motion.span>
          <motion.span
            style={{ opacity: passOp }}
            className="pointer-events-none absolute right-5 top-6 rotate-[10deg] rounded-xl border-[3px] border-tinta bg-white/90 px-3 py-1 font-display text-[19px] font-black uppercase text-tinta"
          >
            {t.descubrir.pass}
          </motion.span>
        </>
      )}
    </motion.div>
  );
}

function Marco({
  children,
  t,
  lang,
  setLang,
}: {
  children: React.ReactNode;
  t: ReturnType<typeof useTextos>["t"];
  lang: ReturnType<typeof useTextos>["lang"];
  setLang: ReturnType<typeof useTextos>["setLang"];
}) {
  return (
    <div className="puntos flex min-h-dvh flex-1 flex-col overflow-x-hidden">
      <Cabecera t={t} lang={lang} setLang={setLang} />
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
