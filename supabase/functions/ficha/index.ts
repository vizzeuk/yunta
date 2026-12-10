// Yunta · Edge Function `ficha`: arma la ficha de founder del usuario que llama.
// Verifica el JWT, lee SU perfil (nunca uno ajeno), llama a la IA y escribe con service role.
// Si no hay key o la IA falla, usa una plantilla con sus respuestas y la marca fuente = 'respaldo'.
import { createClient } from "npm:@supabase/supabase-js@2";
import { fichaConIA, fichaRespaldo, type Perfil } from "../_shared/llm.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ error: "Método no permitido" }, 405);

  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  // 1. Identidad: el JWT del usuario (Auth anónima incluida). Sin JWT válido, nada.
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Falta la sesión" }, 401);
  const { data: auth, error: authErr } = await admin.auth.getUser(token);
  if (authErr || !auth?.user) return json({ error: "Sesión inválida" }, 401);
  const uid = auth.user.id;

  // 2. Su perfil (por id del JWT, no por lo que diga el body).
  const { data: perfil, error: pErr } = await admin
    .from("profiles")
    .select("id,nombre,rol,emprendio,dedicacion,intereses,estilo,busca_tipo,busca_roles,frase")
    .eq("id", uid)
    .maybeSingle();
  if (pErr) return json({ error: "No pudimos leer tu perfil" }, 500);
  if (!perfil) return json({ error: "Primero responde las preguntas" }, 404);

  // 3. IA con respaldo marcado.
  const p = perfil as Perfil;
  const ia = await fichaConIA(p);
  const ficha = ia ?? fichaRespaldo(p);
  const fuente = ia ? "ia" : "respaldo";

  const fila = { profile_id: uid, ...ficha, fuente, updated_at: new Date().toISOString() };
  const { error: wErr } = await admin.from("founder_cards").upsert(fila, { onConflict: "profile_id" });
  if (wErr) return json({ error: "No pudimos guardar tu ficha" }, 500);

  return json({ ficha: fila });
});
