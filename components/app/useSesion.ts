"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Ficha, Perfil } from "./tipos";

export type EstadoSesion = "cargando" | "lista" | "error";

/** Asegura una sesión (Auth anónima, sin registro) y trae mi perfil y mi ficha si existen. */
export function useSesion() {
  const [estado, setEstado] = useState<EstadoSesion>("cargando");
  const [uid, setUid] = useState<string | null>(null);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [ficha, setFicha] = useState<Ficha | null>(null);

  const cargar = useCallback(async () => {
    const supabase = createClient();
    setEstado("cargando");
    try {
      let { data } = await supabase.auth.getSession();
      if (!data.session) {
        const r = await supabase.auth.signInAnonymously();
        if (r.error || !r.data.session) throw r.error ?? new Error("sin sesión");
        data = { session: r.data.session };
      }
      const id = data.session!.user.id;
      setUid(id);
      const [p, f] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", id).maybeSingle(),
        supabase.from("founder_cards").select("*").eq("profile_id", id).maybeSingle(),
      ]);
      if (p.error || f.error) throw p.error ?? f.error;
      setPerfil((p.data as Perfil) ?? null);
      setFicha((f.data as Ficha) ?? null);
      setEstado("lista");
    } catch {
      setEstado("error");
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial de la sesión
    void cargar();
  }, [cargar]);

  return { estado, uid, perfil, ficha, setPerfil, setFicha, recargar: cargar };
}
