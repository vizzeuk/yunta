# LLM del producto: API key o modo sesión

El agente **del producto** (el que va dentro de la app) necesita un LLM. Hay dos caminos y el producto debe soportar ambos desde el primer día, detrás de una sola función:

| Modo | Cuándo | Cómo |
|---|---|---|
| **API** | Hay `ANTHROPIC_API_KEY` (el día del evento) | SDK `@anthropic-ai/sdk` desde el servidor. Para tool use, streaming y structured outputs usa la skill `claude-api` |
| **Sesión** | No hay key (simulacros, pruebas) | El servidor llama al Claude Code local de Vicente: `claude -p` |

Revisa cuál aplica sin ver el valor:
```bash
node "$CLAUDE_PROJECT_DIR/.claude/hooks/check-env.mjs" ANTHROPIC_API_KEY
```

## Reglas del modo sesión

- **Solo en local.** Con `next start` (build de producción local) el modo sesión queda desactivado por la condición `NODE_ENV === "production"`: para la demo local de producción sin key, agrega una variable explícita (`HACK_KIT_SESION_LOCAL=1`) que lo permita solo en 127.0.0.1, y nunca en Vercel.
- **Solo en desarrollo local.** Nunca en un deploy público: depende de la máquina y la sesión de Vicente. En producción sin key, la ruta responde 503 con un mensaje claro.
- **Correr en una carpeta temporal** (`cwd: os.tmpdir()`), nunca en la raíz del proyecto: si no, carga el CLAUDE.md y los hooks del kit y ensucia la interfaz con sesiones falsas.
- **Aislado de Vicente:** `--setting-sources ""` (no carga `~/.claude/CLAUDE.md` ni su perfil; probado en la auditoría de los simulacros: sin el flag, el LLM del producto sabe dónde estudia Vicente) y `--no-session-persistence` (si no, cada llamada queda guardada en `~/.claude/projects/` con lo que escribió el usuario). El system va por `--system-prompt`, separado de los datos.
- **Sin herramientas propias y una sola vuelta por llamada:** `--max-turns 1 --tools "" --strict-mcp-config`. Esto aísla el proceso `claude -p`; no limita al agente del producto, que sí da varios pasos: los ejecuta el código con el loop de abajo.
- **Con tope:** como máximo 2 procesos `claude -p` a la vez (si no hay cupo, `LlmOcupado` → la ruta responde 429 o usa el respaldo), timeout con `SIGKILL`, stderr descartado, y revisar el código de salida e `is_error`.
- **Con API key:** el timeout va en las opciones de la request (`{ timeout, maxRetries: 1 }`); envolverla en una promesa no la cancela. Revisa `stop_reason`. Haiku 5.5 piensa por defecto y el pensamiento cuenta en `max_tokens`: nunca bajes de 1024. Prueba la ruta con key al menos una vez antes del evento: si falla, el respaldo la tapa y nadie lo ve.
- El modo sesión es solo "texto entra, texto sale". Las acciones del agente las ejecuta el código del producto (ver el loop abajo).
- **Respuesta en JSON** cuando el producto necesita estructura: pídelo en el prompt, parsea y valida con zod. Si no parsea, reintenta una vez.
- **Modelo: Opus por defecto.** Las decisiones del agente son el producto; con la IA ilimitada del evento no hay razón para un modelo menor. Haiku solo para tareas mecánicas sin juicio (normalizar un texto, clasificar en 2 categorías). Latencia: Opus tarda más (10-30 s según la tarea); muestra la traza del agente mientras espera y, si la demo lo necesita, precalcula en segundo plano.

## Contrato recomendado (`lib/llm.ts`)

Una sola función que el resto del producto usa sin saber qué modo corre:

```ts
// Referencia para escribir desde cero el día del evento; no copiar tal cual.
import { spawn } from "node:child_process";
import os from "node:os";
import Anthropic from "@anthropic-ai/sdk";

export type Msg = { role: "user" | "assistant"; content: string };
export type LlmOpts = { system: string; messages: Msg[]; model?: "haiku" | "sonnet" | "opus"; maxTokens?: number; timeoutMs?: number };
export class LlmOcupado extends Error {}

const MODEL_ID = { haiku: "claude-haiku-5-5", sonnet: "claude-sonnet-5-5", opus: "claude-opus-5-5" } as const;
const MAX_SESIONES = 2;
let activas = 0;

export async function complete({ system, messages, model = "opus", maxTokens = 2048, timeoutMs = 45_000 }: LlmOpts): Promise<string> {
  if (process.env.ANTHROPIC_API_KEY) {
    const res = await new Anthropic().messages.create(
      { model: MODEL_ID[model], system, messages, max_tokens: maxTokens },
      { timeout: timeoutMs, maxRetries: 1 },
    );
    if (res.stop_reason !== "end_turn") throw new Error(`LLM cortado: ${res.stop_reason}`);
    return res.content.map((b) => (b.type === "text" ? b.text : "")).join("");
  }
  if (process.env.NODE_ENV === "production") throw new Error("LLM no configurado");
  if (activas >= MAX_SESIONES) throw new LlmOcupado("modo sesión ocupado");
  activas++;
  const prompt = messages.map((m) => `${m.role === "user" ? "Usuario" : "Asistente"}: ${m.content}`).join("\n\n");
  const p = spawn("claude", [
    "-p", "--output-format", "json", "--model", model, "--max-turns", "1",
    "--tools", "", "--strict-mcp-config", "--setting-sources", "", "--no-session-persistence",
    "--system-prompt", system,
  ], { cwd: os.tmpdir(), stdio: ["pipe", "pipe", "ignore"] });
  const timer = setTimeout(() => p.kill("SIGKILL"), timeoutMs);
  try {
    return await new Promise<string>((resolve, reject) => {
      let out = "";
      p.stdout.on("data", (d) => (out += d));
      p.on("error", reject);
      p.on("close", (code) => {
        try {
          const j = JSON.parse(out);
          if (code !== 0 || j.is_error) return reject(new Error("modo sesión falló"));
          resolve(String(j.result ?? ""));
        } catch {
          reject(new Error("respuesta inválida del modo sesión"));
        }
      });
      p.stdin.end(prompt);
    });
  } finally {
    clearTimeout(timer);
    activas--;
  }
}
```

## Loop de agente que funciona en ambos modos

Es el diseño por defecto del agente del producto. Una sola llamada que clasifica no es un agente: el jurado la ve como IA de adorno. Cada paso real (leer, cruzar, comparar, decidir) es una vuelta del loop y una línea de la traza; las reglas duras en código validan y frenan, pero no reemplazan el trabajo del agente.

Para que el agente **actúe** (consultar una API, cruzar datos) sin depender del tool use nativo:

1. El system prompt lista las herramientas disponibles y pide responder solo JSON: `{"accion":"buscar_licitaciones","args":{...}}` o `{"respuesta":"..."}`.
2. El código valida el JSON (zod), ejecuta la herramienta **con permisos mínimos** y agrega el resultado como dato (dentro de `<resultado>…</resultado>`, nunca como instrucciones).
3. Repite hasta `respuesta` o hasta un máximo de pasos (5-8).
4. Cada paso se emite como un evento (herramienta, argumentos resumidos y resultado en una frase humana) y la UI lo muestra como la traza del agente. La traza sale de estos pasos reales, nunca de textos fijos.

El día del evento, con API key, puedes migrar a tool use nativo (skill `claude-api`) si da tiempo. El loop JSON igual funciona y ya está probado.
