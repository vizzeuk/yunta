"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useTextos } from "@/lib/i18n-app";
import { Yunti } from "@/components/brand/Yunti";
import { Cabecera, Estado } from "@/components/app/Cabecera";
import { FichaFounder } from "@/components/app/FichaFounder";
import { useSesion } from "@/components/app/useSesion";
import { ROLES, type Ficha, type Perfil } from "@/components/app/tipos";

type Respuestas = {
  nombre: string;
  rol: string;
  emprendio: string;
  dedicacion: string;
  intereses: string[];
  estilo: string;
  busca_tipo: string;
  busca_roles: string[];
  frase: string;
  link: string;
  contacto: string;
};

const VACIAS: Respuestas = {
  nombre: "",
  rol: "",
  emprendio: "",
  dedicacion: "",
  intereses: [],
  estilo: "",
  busca_tipo: "",
  busca_roles: [],
  frase: "",
  link: "",
  contacto: "",
};

type Unica = "rol" | "emprendio" | "dedicacion" | "estilo" | "busca_tipo";
type Multiple = "intereses" | "busca_roles";

type Paso =
  | { k: "nombre" }
  | { k: Unica; tk: "rol" | "emprendio" | "dedicacion" | "estilo" | "buscaTipo"; ops: string[] }
  | { k: Multiple; tk: "intereses" | "buscaRoles"; ops: string[] }
  | { k: "frase" }
  | { k: "contacto" };

const PASOS: Paso[] = [
  { k: "nombre" },
  { k: "rol", tk: "rol", ops: ROLES },
  { k: "emprendio", tk: "emprendio", ops: ["nunca", "una", "varias", "ahora"] },
  { k: "dedicacion", tk: "dedicacion", ops: ["hackathon", "part_time", "full_time"] },
  { k: "intereses", tk: "intereses", ops: ["ia", "fintech", "salud", "educacion", "clima", "otro"] },
  { k: "estilo", tk: "estilo", ops: ["rapido", "planificar", "depende"] },
  { k: "busca_tipo", tk: "buscaTipo", ops: ["cofounder", "hackathon", "sumarme"] },
  { k: "busca_roles", tk: "buscaRoles", ops: ROLES },
  { k: "frase" },
  { k: "contacto" },
];

/** "linkedin.com/in/x" -> "https://linkedin.com/in/x". Devuelve null si no es un link http(s) válido. */
function normalizarLink(x: string): string | null {
  const s = x.trim();
  if (!s) return null;
  const conEsquema = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const u = new URL(conEsquema);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) return null;
    return u.toString();
  } catch {
    return null;
  }
}

const primerNombre = (s: string) => s.trim().split(/\s+/)[0]?.slice(0, 40) ?? "";

export default function Empezar() {
  const { t, lang, setLang } = useTextos();
  const sesion = useSesion();
  const [paso, setPaso] = useState(0);
  const [dir, setDir] = useState(1);
  const [r, setR] = useState<Respuestas>(VACIAS);
  const [fase, setFase] = useState<"preguntas" | "generando" | "ficha">("preguntas");
  const [error, setError] = useState<string | null>(null);
  const [rehacer, setRehacer] = useState(false);

  const total = PASOS.length;
  const actual = PASOS[paso];

  const ir = (n: number) => {
    setDir(n > paso ? 1 : -1);
    setPaso(Math.max(0, Math.min(total - 1, n)));
  };

  async function crear(conContacto: boolean) {
    if (!sesion.uid) return;
    setError(null);
    const link = conContacto ? normalizarLink(r.link) : null;
    if (conContacto && r.link.trim() && !link) {
      setError(t.empezar.contacto.linkMal);
      return;
    }
    setFase("generando");
    const supabase = createClient();
    const perfil = {
      id: sesion.uid,
      nombre: primerNombre(r.nombre),
      rol: r.rol,
      emprendio: r.emprendio,
      dedicacion: r.dedicacion,
      intereses: r.intereses,
      estilo: r.estilo,
      busca_tipo: r.busca_tipo,
      busca_roles: r.busca_roles,
      frase: r.frase.trim().slice(0, 280),
    };
    const p = await supabase.from("profiles").upsert(perfil, { onConflict: "id" }).select("*").single();
    if (p.error) {
      setFase("preguntas");
      setError(t.empezar.error);
      return;
    }
    const contacto = conContacto ? r.contacto.trim().slice(0, 120) || null : null;
    const priv = await supabase
      .from("profile_private")
      .upsert({ profile_id: sesion.uid, link, contacto }, { onConflict: "profile_id" });
    if (priv.error) {
      setFase("preguntas");
      setError(t.empezar.error);
      return;
    }
    sesion.setPerfil(p.data as Perfil);

    const f = await supabase.functions.invoke("ficha", { body: {} });
    const ficha = (f.data as { ficha?: Ficha } | null)?.ficha;
    setRehacer(false);
    if (f.error || !ficha) {
      setError(t.empezar.errorFicha);
      setFase("ficha");
      sesion.setFicha(null);
      return;
    }
    sesion.setFicha(ficha);
    setFase("ficha");
  }

  async function reintentarFicha() {
    setError(null);
    setFase("generando");
    const f = await createClient().functions.invoke("ficha", { body: {} });
    const ficha = (f.data as { ficha?: Ficha } | null)?.ficha;
    if (f.error || !ficha) {
      setError(t.empezar.errorFicha);
      setFase("ficha");
      return;
    }
    sesion.setFicha(ficha);
    setFase("ficha");
  }

  function empezarDeNuevo() {
    const p = sesion.perfil;
    if (p) {
      setR({
        ...VACIAS,
        nombre: p.nombre,
        rol: p.rol,
        emprendio: p.emprendio,
        dedicacion: p.dedicacion,
        intereses: p.intereses,
        estilo: p.estilo,
        busca_tipo: p.busca_tipo,
        busca_roles: p.busca_roles,
        frase: p.frase,
      });
    }
    setPaso(0);
    setError(null);
    setRehacer(true);
    setFase("preguntas");
  }

  // ---- estados de la sesión
  if (sesion.estado === "cargando") {
    return (
      <Pantalla t={t} lang={lang} setLang={setLang}>
        <Estado texto={t.comun.entrando}>
          <Yunti pose="saluda" size={110} />
        </Estado>
      </Pantalla>
    );
  }
  if (sesion.estado === "error") {
    return (
      <Pantalla t={t} lang={lang} setLang={setLang}>
        <Estado texto={t.comun.errorSesion} accion={t.comun.reintentar} onAccion={sesion.recargar}>
          <Yunti pose="piensa" size={110} />
        </Estado>
      </Pantalla>
    );
  }

  if (fase === "generando") {
    return (
      <Pantalla t={t} lang={lang} setLang={setLang}>
        <Estado texto={t.empezar.generando.p}>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}>
            <Yunti pose="piensa" size={120} />
          </motion.div>
          <h1 className="titulo text-[28px]">{t.empezar.generando.t}</h1>
        </Estado>
      </Pantalla>
    );
  }

  // ---- ya tiene ficha (o la acaba de crear)
  if (sesion.perfil && !rehacer) {
    const perfil = sesion.perfil!;
    return (
      <Pantalla t={t} lang={lang} setLang={setLang} conNav>
        <div className="mx-auto w-full max-w-[480px] px-4 pb-10 pt-4">
          <motion.div
            initial={{ scale: 0.6, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className="flex justify-center"
          >
            <Yunti pose="celebra" size={104} />
          </motion.div>
          <h1 className="titulo mt-2 text-center text-[30px]">{t.empezar.lista.t(perfil.nombre)}</h1>
          <div className="mt-5">
            <FichaFounder perfil={perfil} ficha={sesion.ficha} t={t} revelar />
          </div>
          {sesion.ficha?.fuente === "respaldo" && (
            <p className="mt-3 text-center text-[12.5px] text-gris-600">{t.empezar.respaldo}</p>
          )}
          {(error || !sesion.ficha) && (
            <div className="mt-4 rounded-2xl bg-white p-4 text-center text-[14px] text-gris-700 ring-1 ring-gris-200">
              {error ?? t.empezar.errorFicha}
              <button type="button" onClick={reintentarFicha} className="mt-2 block w-full font-bold text-azul">
                {t.comun.reintentar}
              </button>
            </div>
          )}
          <Link
            href="/descubrir"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-azul px-5 py-4 text-[17px] font-bold text-white shadow-card active:scale-[0.98]"
          >
            {t.empezar.lista.cta} <ArrowRight className="size-5" strokeWidth={2.6} />
          </Link>
          <button
            type="button"
            onClick={empezarDeNuevo}
            className="mt-3 w-full rounded-2xl px-5 py-3 text-[14.5px] font-semibold text-gris-600 hover:bg-gris-100"
          >
            {t.empezar.lista.rehacer}
          </button>
        </div>
      </Pantalla>
    );
  }

  // ---- preguntas
  const valido = (() => {
    switch (actual.k) {
      case "nombre":
        return primerNombre(r.nombre).length >= 1;
      case "intereses":
      case "busca_roles":
        return r[actual.k].length > 0;
      case "frase":
        return r.frase.trim().length >= 3;
      case "contacto":
        return true;
      default:
        return r[actual.k] !== "";
    }
  })();

  const elegirUnica = (k: Unica, v: string) => {
    setR((x) => ({ ...x, [k]: v }));
    setTimeout(() => ir(paso + 1), 180);
  };
  const alternar = (k: Multiple, v: string) =>
    setR((x) => ({ ...x, [k]: x[k].includes(v) ? x[k].filter((y) => y !== v) : [...x[k], v] }));

  return (
    <Pantalla t={t} lang={lang} setLang={setLang}>
      <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-4 pb-6 pt-5">
        <div className="flex items-center justify-between text-[12.5px] font-medium text-gris-600">
          <span>{t.empezar.paso(paso + 1, total)}</span>
          <span className="flex gap-1" aria-hidden>
            {PASOS.map((_, n) => (
              <span key={n} className={`h-1.5 w-4 rounded-full transition-colors ${n <= paso ? "bg-azul" : "bg-gris-200"}`} />
            ))}
          </span>
        </div>

        <div className="relative mt-6 flex-1">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={paso}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              {actual.k === "nombre" && (
                <div>
                  <h1 className="titulo text-[32px]">{t.empezar.nombre.t}</h1>
                  <p className="mt-2 text-[15px] leading-snug text-gris-600">{t.empezar.nombre.p}</p>
                  <input
                    autoFocus
                    value={r.nombre}
                    maxLength={40}
                    autoComplete="given-name"
                    onChange={(e) => setR((x) => ({ ...x, nombre: e.target.value }))}
                    onKeyDown={(e) => e.key === "Enter" && valido && ir(paso + 1)}
                    placeholder={t.empezar.nombre.ph}
                    className="mt-6 w-full rounded-2xl bg-white px-4 py-4 text-[20px] font-semibold shadow-card outline-none ring-1 ring-black/5 placeholder:text-gris-400 focus:ring-2 focus:ring-azul"
                  />
                </div>
              )}

              {"tk" in actual && (
                <div>
                  <h1 className="titulo text-[32px]">{t.empezar[actual.tk].t}</h1>
                  {(actual.k === "intereses" || actual.k === "busca_roles") && (
                    <p className="mt-2 text-[15px] text-gris-600">{t.empezar.elige}</p>
                  )}
                  <div className={`mt-6 grid gap-2.5 ${actual.ops.length > 4 || actual.ops.length === 4 ? "grid-cols-2" : "grid-cols-1"}`}>
                    {actual.ops.map((op) => {
                      const multiple = actual.k === "intereses" || actual.k === "busca_roles";
                      const activo = multiple
                        ? r[actual.k as Multiple].includes(op)
                        : r[actual.k as Unica] === op;
                      return (
                        <button
                          key={op}
                          type="button"
                          aria-pressed={activo}
                          onClick={() => (multiple ? alternar(actual.k as Multiple, op) : elegirUnica(actual.k as Unica, op))}
                          className={`flex min-h-[60px] items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-[16px] font-semibold transition active:scale-[0.97] ${
                            activo ? "bg-azul text-white shadow-card" : "bg-white text-tinta ring-1 ring-gris-200 hover:ring-azul/40"
                          }`}
                        >
                          {activo && <Check className="size-4.5 shrink-0" strokeWidth={3} />}
                          {(t.empezar[actual.tk].ops as Record<string, string>)[op]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {actual.k === "frase" && (
                <div>
                  <h1 className="titulo text-[30px]">{t.empezar.frase.t}</h1>
                  <p className="mt-2 text-[15px] leading-snug text-gris-600">{t.empezar.frase.p}</p>
                  <textarea
                    autoFocus
                    rows={4}
                    maxLength={280}
                    value={r.frase}
                    onChange={(e) => setR((x) => ({ ...x, frase: e.target.value }))}
                    placeholder={t.empezar.frase.ph}
                    className="mt-6 w-full resize-none rounded-2xl bg-white px-4 py-3.5 text-[17px] leading-snug shadow-card outline-none ring-1 ring-black/5 placeholder:text-gris-400 focus:ring-2 focus:ring-azul"
                  />
                  <p className="mt-1.5 text-right font-mono text-[11px] text-gris-400">{r.frase.length}/280</p>
                </div>
              )}

              {actual.k === "contacto" && (
                <div>
                  <h1 className="titulo text-[30px]">{t.empezar.contacto.t}</h1>
                  <p className="mt-2 text-[15px] leading-snug text-gris-600">{t.empezar.contacto.p}</p>
                  <label className="mt-6 block text-[13px] font-semibold text-gris-700">
                    {t.empezar.contacto.link}
                    <input
                      value={r.link}
                      inputMode="url"
                      maxLength={300}
                      onChange={(e) => setR((x) => ({ ...x, link: e.target.value }))}
                      placeholder={t.empezar.contacto.linkPh}
                      className="mt-1.5 w-full rounded-2xl bg-white px-4 py-3.5 text-[16px] font-normal shadow-card outline-none ring-1 ring-black/5 placeholder:text-gris-400 focus:ring-2 focus:ring-azul"
                    />
                  </label>
                  <label className="mt-4 block text-[13px] font-semibold text-gris-700">
                    {t.empezar.contacto.contacto}
                    <input
                      value={r.contacto}
                      maxLength={120}
                      onChange={(e) => setR((x) => ({ ...x, contacto: e.target.value }))}
                      placeholder={t.empezar.contacto.contactoPh}
                      className="mt-1.5 w-full rounded-2xl bg-white px-4 py-3.5 text-[16px] font-normal shadow-card outline-none ring-1 ring-black/5 placeholder:text-gris-400 focus:ring-2 focus:ring-azul"
                    />
                  </label>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-2xl bg-white p-3.5 text-[14px] text-tinta ring-1 ring-gris-300">
            {error}
          </p>
        )}

        <div className="mt-6 flex items-center gap-3">
          {paso > 0 && (
            <button
              type="button"
              onClick={() => ir(paso - 1)}
              className="flex items-center gap-1.5 rounded-2xl px-4 py-4 text-[15px] font-semibold text-gris-700 hover:bg-gris-100"
            >
              <ArrowLeft className="size-4.5" strokeWidth={2.6} /> {t.empezar.atras}
            </button>
          )}
          {actual.k === "contacto" ? (
            <div className="flex flex-1 flex-col gap-2">
              <button
                type="button"
                onClick={() => crear(true)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-azul px-5 py-4 text-[17px] font-bold text-white shadow-card active:scale-[0.98]"
              >
                {t.empezar.contacto.crear} <ArrowRight className="size-5" strokeWidth={2.6} />
              </button>
              {!r.link.trim() && !r.contacto.trim() && (
                <button type="button" onClick={() => crear(false)} className="py-1.5 text-[13.5px] font-semibold text-gris-600">
                  {t.empezar.contacto.saltar}
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              disabled={!valido}
              onClick={() => ir(paso + 1)}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-azul px-5 py-4 text-[17px] font-bold text-white shadow-card transition active:scale-[0.98] disabled:bg-gris-300 disabled:shadow-none"
            >
              {t.empezar.seguir} <ArrowRight className="size-5" strokeWidth={2.6} />
            </button>
          )}
        </div>
      </div>
    </Pantalla>
  );
}

function Pantalla({
  children,
  t,
  lang,
  setLang,
  conNav = false,
}: {
  children: React.ReactNode;
  t: ReturnType<typeof useTextos>["t"];
  lang: ReturnType<typeof useTextos>["lang"];
  setLang: ReturnType<typeof useTextos>["setLang"];
  conNav?: boolean;
}) {
  return (
    <div className="puntos flex min-h-dvh flex-1 flex-col">
      <Cabecera t={t} lang={lang} setLang={setLang} conNav={conNav} />
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
