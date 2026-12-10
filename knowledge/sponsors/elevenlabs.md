# ElevenLabs (sponsor Silver, premio "Mejor uso de ElevenLabs")

Voz para agentes: **ElevenAgents** (agentes conversacionales de voz con tools), TTS, STT (Scribe), diseño de voces y música/SFX. Es el sponsor con la superficie más grande y el único con premio propio declarado: aquí conviene invertir.

Verificado el 4-dic-2026 con las docs (`https://elevenlabs.io/docs/llms.txt`; cada página existe en `.md`) y npm. No se creó cuenta ni se hizo ninguna llamada autenticada.

## Resumen

| Ítem | Valor |
|---|---|
| Docs | https://elevenlabs.io/docs · índice para LLMs: `https://elevenlabs.io/docs/eleven-agents/llms.txt` |
| API base | `https://api.elevenlabs.io` (header `xi-api-key: <key>`) |
| Paquetes npm | `@elevenlabs/react` 1.25.1 (re-exporta `@elevenlabs/client` 1.39.1) · `@elevenlabs/elevenlabs-js` 2.81.0 (servidor) · `@elevenlabs/cli` 1.16.1 (bin `elevenlabs`) |
| MCP | **Hosted MCP** para administrar agentes desde Claude: `https://api.elevenlabs.io/v1/mcp`. Y al revés: tus agentes pueden **consumir** servidores MCP externos (SSE o Streamable HTTP) |
| Alta | https://elevenlabs.io/app/sign-up → API key en el perfil. Self-service, inmediata |
| Plan free | 15 min de ElevenAgents, 10.000 caracteres TTS (v4/v3/Multilingual) o 20.000 (Flash), 4 llamadas concurrentes. Minuto extra de agente: USD 0,08 |
| Starter | USD 6/mes (**primer mes USD 1**): 75 min de agente, 75.000 caracteres, 6 concurrentes |
| Créditos del evento | No confirmados. Pregunta en el stand por un cupón apenas llegues [sin verificar] |

**Decisión práctica:** 15 minutos no alcanzan para desarrollar y hacer la demo. Si no hay cupón, el Starter a USD 1 (75 min) es la mejor inversión del hackathon. Prueba las tools en modo texto (`textOnly`) para no quemar minutos de voz.

## Modelos (IDs tal cual)

| Uso | Modelo | Latencia del modelo (mediana, sin red) | Nota |
|---|---|---|---|
| TTS conversacional rápido | `eleven_flash_v2_5` | ~100 ms | 32 idiomas, incluye `es`. Mitad de precio |
| TTS conversacional expresivo | `eleven_v3_conversational` | ~165 ms | Audio tags para emoción |
| TTS tiempo real más nuevo | `eleven_v4_turbo` | ~100 ms | 90+ idiomas, audio tags |
| TTS máxima calidad (no tiempo real) | `eleven_v4`, `eleven_v3` | — | Narración, intro del pitch |
| STT archivo | `scribe_v3` | — | Diarización, keyterms (hasta 1.000), números como dígitos |
| STT tiempo real | `scribe_v3_live` | — | Predicción de turno, keyterms (hasta 10.000), detección de entidades |
| Diseño de voz | `eleven_ttv_v3` | — | Voz desde un prompt de texto |
| Agente "todo en uno" | `eleven_realtime_v1_mini` / `eleven_realtime_v1_max` | — | STT + LLM + TTS afinados juntos; Max hace tool calling. **No admite Custom LLM** |

`eleven_flash_v2` (el default de un agente nuevo) es **solo inglés**.

## ElevenAgents: cómo conectar un agente de voz a tu backend

Arquitectura recomendada para 24 h:

```
Navegador (Next.js)                       ElevenLabs cloud                        Tu backend (Vercel)
@elevenlabs/react  ── WebRTC (voz) ──►  agente: STT + LLM + TTS  ── webhook tool ──►  /api/tools/*  ──► Croma, Mercado Público, Payku...
   ▲  client tools (UI)  ◄────────────  (llama tools del cliente)
   └─ /api/el/token (tu server pide el token con la API key)
```

Cuatro tipos de tool:

| Tipo | Dónde corre | Úsalo para | Gotcha |
|---|---|---|---|
| **Webhook (server) tool** | ElevenLabs llama a **tu URL HTTPS** | Consultar datos y ejecutar acciones (la mayoría de los casos) | La URL debe ser pública: deploy en Vercel o túnel (`cloudflared tunnel --url http://localhost:3000`). `localhost` no sirve |
| **Client tool** | En el navegador, vía el SDK | Cambiar la UI: mostrar un mapa, abrir un modal, pintar la tarjeta de un resultado | El nombre debe calzar exacto con el del dashboard. Marca **Wait for response** si el agente necesita el valor de retorno |
| **MCP server** | Servidor MCP remoto | Reusar un MCP existente (Croma, Firecrawl, el tuyo) | MCP viene **apagado por workspace**: alguien debe aceptar los términos en https://elevenlabs.io/app/agents/integrations. Tiene aprobaciones por tool (`sendMCPToolApprovalResult`) |
| System tools | Internas | `end_call`, `language_detection`, `transfer_to_agent`, `skip_turn`, `update_state` | — |

**Code tools** (JS que corre en ElevenLabs) son **solo Enterprise**: no cuentes con ellas.

Otras piezas útiles:
- **Dynamic variables**: valores por sesión (`{{nombre}}`) en el prompt y en las tools. Las respuestas de un webhook pueden asignarse a variables. Para auth de usuario usa **secret dynamic variables** enviadas como header y valida en tu server (la doc advierte no confiar en variables que pone el cliente).
- **Auth de tools**: headers con secretos del workspace, OAuth2 client credentials, JWT o Bearer.
- **Tool call sounds** (audio ambiente mientras corre una tool) y **tool interruptions** (si el usuario puede interrumpir mientras corre).
- **Custom LLM**: apunta el agente a tu endpoint compatible con OpenAI (`/v1/chat/completions` o `/v1/responses`, SSE con `data: {...}\n\n` y `data: [DONE]`). Sirve si quieres usar tu propio loop de agente o la API key "ilimitada" del evento. No funciona con los modelos Realtime.
- LLMs nativos disponibles en el agente: Claude (Opus 5.5, Sonnet 5.5, Haiku 4.5...), Gemini (3.x Flash...), GPT-6.x, GLM y Qwen. Para voz, elige uno **rápido** (Haiku 4.5 o un Flash): la latencia del LLM domina.
- **Multi-voice**, **expressive mode**, **pronunciation dictionaries** (RUT, UF, Fonasa, ClaveÚnica), **language presets** y **WhatsApp** / **Twilio** para llamadas reales.
- **Hosted MCP** (`https://api.elevenlabs.io/v1/mcp`): crea y configura agentes desde Claude Code en lenguaje natural. Ahorra tiempo de dashboard.

### 1. Token del lado del servidor (agente privado)

`app/api/el/token/route.ts`

```ts
export async function GET() {
  const r = await fetch(
    `https://api.elevenlabs.io/v1/convai/conversation/token?agent_id=${process.env.ELEVENLABS_AGENT_ID}`,
    { headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY! }, cache: "no-store" },
  );
  if (!r.ok) return Response.json({ error: "token" }, { status: 502 });
  const { token } = await r.json();
  return Response.json({ token });
}
```

Para WebSocket en vez de WebRTC: `GET /v1/convai/conversation/get-signed-url?agent_id=...` devuelve `signed_url` (expira pronto; las conversaciones ya iniciadas siguen).

### 2. Cliente con client tool

`app/components/voice-agent.tsx`

```tsx
"use client";
import { ConversationProvider, useConversation, useConversationClientTool } from "@elevenlabs/react";
import { useState } from "react";

export function VoiceAgent() {
  return (
    <ConversationProvider onError={(e) => console.error(e)}>
      <Inner />
    </ConversationProvider>
  );
}

function Inner() {
  const conversation = useConversation();
  const [card, setCard] = useState<{ title: string; body: string } | null>(null);

  // Debe existir una client tool "show_card" en el agente, con "Wait for response" si quieres el retorno
  useConversationClientTool("show_card", (p: { title: string; body: string }) => {
    setCard(p);
    return "Tarjeta mostrada";
  });

  async function start() {
    await navigator.mediaDevices.getUserMedia({ audio: true });
    const { token } = await fetch("/api/el/token").then((r) => r.json());
    await conversation.startSession({ conversationToken: token, userId: "demo" });
  }

  return (
    <div>
      <button onClick={conversation.status === "connected" ? () => conversation.endSession() : start}>
        {conversation.status === "connected" ? "Terminar" : "Hablar"}
      </button>
      <p>{conversation.isSpeaking ? "Hablando" : "Escuchando"}</p>
      {card && <article><h3>{card.title}</h3><p>{card.body}</p></article>}
    </div>
  );
}
```

Métodos útiles del hook: `sendUserMessage` (texto como turno del usuario), `sendContextualUpdate` (contexto sin forzar respuesta, ej. "el usuario abrió la ficha X"), `sendUserActivity`, `getInputByteFrequencyData` / `getOutputByteFrequencyData` (para animar un orbe), `onMessage` (transcripción en vivo), `onAgentChatResponsePart` (texto en streaming). Para pasar variables por sesión, `startSession` acepta `dynamicVariables` [sin verificar nombre exacto en esta versión].

### 3. Webhook tool en tu backend

`app/api/tools/buscar-norma/route.ts`

```ts
export async function POST(req: Request) {
  // Header secreto configurado en la tool (guardado como secret en ElevenLabs)
  if (req.headers.get("x-tool-secret") !== process.env.TOOL_SECRET) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const { query } = (await req.json()) as { query: string };
  const r = await fetch("https://api.croma.run/cl/leychile/norms-search/v1", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CROMA_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, status: "in_force", per_page: 3 }),
  });
  const { data } = await r.json();
  // Devuelve poco y en lenguaje hablable: el LLM lo va a leer en voz alta
  return Response.json({
    resultados: data.results.map((n: any) => ({ titulo: n.title, numero: n.number, url: n.official_url })),
  });
}
```

Registrar la tool por API (o en el dashboard: Agent → Add Tool → Webhook):

```ts
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
const el = new ElevenLabsClient(); // lee ELEVENLABS_API_KEY
const tool = await el.conversationalAi.tools.create({
  toolConfig: {
    type: "webhook",
    name: "buscar_norma",
    description: "Busca leyes chilenas vigentes por tema. Úsala cuando el usuario pregunte qué dice la ley.",
    apiSchema: {
      url: "https://TU-APP.vercel.app/api/tools/buscar-norma",
      method: "POST",
      requestBodySchema: { type: "object", properties: { query: { type: "string", description: "Tema en español" } }, required: ["query"] }, // [sin verificar nombre camelCase]
    },
  },
});
await el.conversationalAi.agents.update(process.env.ELEVENLABS_AGENT_ID!, {
  conversationConfig: { agent: { prompt: { toolIds: [tool.id] } } },
});
```

En JSON de la CLI el campo es `api_schema` con `path_params_schema` / `query_params_schema` / `request_body_schema`. Crear agentes por API: `POST https://api.elevenlabs.io/v1/convai/agents/create`.

## TTS en streaming (sin agente)

`app/api/tts/route.ts`

```ts
export async function POST(req: Request) {
  const { text } = await req.json();
  const r = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${process.env.ELEVENLABS_VOICE_ID}/stream?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY!, "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: "eleven_flash_v2_5", language_code: "es" }),
    },
  );
  if (!r.ok || !r.body) return new Response(await r.text(), { status: r.status });
  return new Response(r.body, { headers: { "Content-Type": "audio/mpeg" } });
}
```

Para texto que llega token a token desde un LLM, usa el WebSocket `wss://api.elevenlabs.io/v1/text-to-speech/{voice_id}/stream-input` (solo cuenta concurrencia mientras genera audio). Con timestamps: `/v1/text-to-speech/{voice_id}/stream/with-timestamps` (sirve para subtítulos sincronizados).

## STT (Scribe)

`app/api/stt/route.ts`

```ts
export async function POST(req: Request) {
  const file = (await req.formData()).get("file") as File;
  const fd = new FormData();
  fd.append("model_id", "scribe_v3");
  fd.append("file", file);
  fd.append("language_code", "es");
  fd.append("numbers_format", "digits");
  const r = await fetch("https://api.elevenlabs.io/v1/speech-to-text", {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY! },
    body: fd,
  });
  return Response.json(await r.json(), { status: r.status });
}
```

Opciones que lucen en demo: `diarize`, `detect_speaker_roles` (agente vs cliente), `entity_detection` (PII), `transcript_edit` (instrucción en lenguaje natural sobre la transcripción), `source_url` (transcribe un YouTube, por ejemplo una sesión del Congreso). Tiempo real: WebSocket `GET /v1/speech-to-text/realtime` con `xi-api-key` o con un token de un solo uso para el navegador.

## Diseño de voz (voz chilena propia)

```ts
// 1) Previews
const d = await fetch("https://api.elevenlabs.io/v1/text-to-voice/design", {
  method: "POST",
  headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY!, "Content-Type": "application/json" },
  body: JSON.stringify({
    voice_description: "Mujer chilena de Santiago, 35 años, cálida y cercana, acento chileno natural, ritmo pausado, funcionaria de atención ciudadana",
    model_id: "eleven_ttv_v3",
    auto_generate_text: true,
  }),
}).then((r) => r.json()); // d.previews[i].generated_voice_id (+ audio en base64)

// 2) Guardar la elegida
const v = await fetch("https://api.elevenlabs.io/v1/text-to-voice", {
  method: "POST",
  headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY!, "Content-Type": "application/json" },
  body: JSON.stringify({ voice_name: "Atenea CL", voice_description: "Voz de la demo", generated_voice_id: d.previews[0].generated_voice_id }),
}).then((r) => r.json()); // v.voice_id → úsalo en el agente o en TTS
```

## Español de Chile

- El idioma del agente es `es` (no hay `es-CL`). El acento lo pone la **voz**, no el idioma.
- Opciones: (1) Voice Library filtrando idioma Spanish + acento Chilean (el filtro exige sesión iniciada; desde la API pública sin login no se puede filtrar); (2) diseñar una voz chilena con `eleven_ttv_v3` (arriba). Hay voces comunitarias chilenas listadas por terceros (ej. "Cristian Cornejo", `ClNifCEVq1smkl4M3aTk`) [sin verificar vigencia].
- Pronunciación: crea un **pronunciation dictionary** para siglas (RUT → "rut", SII → "ese i i", UF → "u efe", ClaveÚnica). Para STT, pasa keyterms con nombres de instituciones y comunas.
- Si el agente atiende a extranjeros (migrantes haitianos), agrega `language_presets` con `ht`/`fr` [sin verificar soporte de criollo haitiano] o la system tool `language_detection`.

## Latencia: qué controlar

1. **LLM**: es lo que más pesa. Usa uno rápido y un prompt corto; pide respuestas de 1-2 frases.
2. **Tools**: tu webhook debe responder en < 1-2 s. Cachea (Croma, Mercado Público son lentos), devuelve JSON chico. Activa *tool call sounds* o haz que el agente diga "déjame revisar" antes.
3. **TTS**: Flash v2.5 o v4 Turbo (~100 ms mediana del modelo, sin red).
4. **Red**: el SDK usa WebRTC para voz por defecto. Desde Chile el servidor por defecto es `us`. Prueba la red del evento temprano; si WebRTC falla, cae a WebSocket con `connectionType: "websocket"` y ten un hotspot de respaldo [sin verificar política de red del evento].

## Gotchas

- Agente nuevo = inglés + `eleven_flash_v2`. **Cambia idioma a `es` y el modelo TTS** o sonará mal o no hablará español.
- Webhook tools necesitan HTTPS público. Deploy temprano en Vercel o túnel.
- Client tools sin **Wait for response** no devuelven el valor al agente (asume éxito y sigue).
- `overrides` (prompt, primer mensaje, voz) deben estar habilitados en la configuración de seguridad del agente o la sesión falla [sin verificar ubicación exacta en el dashboard].
- Agente público (solo `agentId`) = cualquiera con el ID gasta tus minutos. Para la demo pública usa token desde tu server.
- Micrófono requiere HTTPS o `localhost`.
- Concurrencia free: 4 llamadas. No dejes pestañas con sesiones abiertas.
- MCP: no disponible en Zero Retention/HIPAA; hay que habilitarlo por workspace.
- Code tools: Enterprise. Custom LLM: incompatible con Realtime models.

## Qué ganaría "Mejor uso de ElevenLabs" (inferencia)

Las bases de los hackathons de ElevenLabs puntúan **creatividad 40 %, uso efectivo de la tecnología 40 %, demo 20 %** (https://hacks.elevenlabs.io/terms). En Penn AI Hackathon 2026 ganó "Best use of ElevenLabs" un equipo de **seguimiento de salud por voz**. Patrón ganador probable:

1. **La voz es imprescindible, no decorativa.** El usuario objetivo no puede o no quiere usar una pantalla: adultos mayores, baja alfabetización digital, personas ciegas, alguien manejando, una llamada telefónica.
2. **El agente hace cosas reales con tools** (consulta datos públicos, agenda, cobra con Payku), no solo responde preguntas.
3. **Varias capacidades combinadas con sentido:** ElevenAgents + voz chilena diseñada + Scribe para documentos/audios + client tools que muestran evidencia en pantalla + multi-voice o expressive mode.
4. **Demo en vivo que se siente real:** hablarle en chileno, que entienda modismos, que llame por teléfono a un jurado (Twilio) o atienda por WhatsApp. Transcripción y tool calls visibles en pantalla.
5. Cierre con métrica: "esto atiende N llamadas simultáneas a USD 0,08/min vs una OIRS".
