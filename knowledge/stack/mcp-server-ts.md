# Receta: exponer el producto como servidor MCP (TypeScript)

Verificado el 4-dic-2026 **en la práctica** con Next.js 16.5, `@modelcontextprotocol/server@2.4.0`, `@modelcontextprotocol/sdk@1.32.2`, zod 4.6, MCP Inspector 2.17 y Claude Code: `tools/list`, `tools/call`, validación de entrada, 401 sin token, stdio, `next build` + `next start`, y una llamada real desde `claude -p`.

**Cuándo:** el track pide "agent-ready", "agent infrastructure" o que otros agentes usen el producto. La capacidad central del producto (buscar, evaluar, decidir) se ofrece como 1-3 herramientas MCP. **No** lo hagas si el jurado no lo va a usar: es una pieza más que mantener. **Tiempo:** 20-30 min.

## Qué SDK

El SDK oficial ahora tiene dos líneas. La estable (v2, especificación 2026-07-28) se separó en paquetes: `@modelcontextprotocol/server` y `@modelcontextprotocol/client`. El paquete clásico `@modelcontextprotocol/sdk` es la v1 (sigue publicado y funciona). **Usa v2:** `createMcpHandler` devuelve un `fetch(Request) → Response` que se monta directo en un route handler de Next, y atiende también a los clientes de la especificación 2025 (Claude Code y el Inspector actuales) sin configurar nada. Abajo está la variante v1 por si algo falla.

```bash
pnpm add @modelcontextprotocol/server zod
pnpm add -D tsx            # solo si vas a ofrecer stdio
```

## 1. El servidor (`lib/mcp-server.ts`)

Una fábrica que crea el servidor; el SDK la llama en cada request. Las herramientas llaman a la lógica del producto (`lib/…`), no al route handler ni a la UI.

```ts
// Referencia para escribir desde cero el día del evento; no copiar tal cual.
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { buscarLicitaciones, detalleLicitacion } from "@/lib/licitaciones"; // tu lógica real

export function buildMcpServer() {
  const server = new McpServer({ name: "producto", version: "0.1.0" });

  server.registerTool(
    "buscar_licitaciones",
    {
      title: "Buscar licitaciones",
      description: "Busca licitaciones por palabra clave. Solo lectura. Devuelve hasta `limite` resultados con id, título y monto.",
      inputSchema: z.object({
        query: z.string().min(2).max(100).describe("Palabra clave, p. ej. 'notebooks'"),
        limite: z.number().int().min(1).max(20).default(5),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ query, limite }) => {
      const items = await buscarLicitaciones(query, limite);
      return { content: [{ type: "text", text: JSON.stringify(items) }], structuredContent: { items } };
    },
  );

  server.registerTool(
    "detalle_licitacion",
    {
      title: "Detalle de licitación",
      description: "Detalle de una licitación por su código. Solo lectura.",
      inputSchema: z.object({ id: z.string().regex(/^[0-9]{1,6}-[0-9]{1,4}-[A-Z0-9]{2,4}$/) }),
      annotations: { readOnlyHint: true },
    },
    async ({ id }) => {
      const item = await detalleLicitacion(id);
      if (!item) return { isError: true, content: [{ type: "text", text: `No existe ${id}` }] };
      return { content: [{ type: "text", text: JSON.stringify(item) }] };
    },
  );

  return server;
}
```

- `inputSchema` es un `z.object(...)` (zod 4). El SDK lo publica como JSON Schema y valida antes de llamar a tu función: una entrada inválida vuelve como `isError: true` con el motivo, sin ejecutar nada (probado).
- `description` es lo que lee el otro agente para decidir: di qué hace, qué devuelve y que es de solo lectura.

## 2. HTTP dentro de Next (`app/api/mcp/route.ts`)

```ts
// Referencia para escribir desde cero el día del evento; no copiar tal cual.
import { timingSafeEqual } from "node:crypto";
import { createMcpHandler } from "@modelcontextprotocol/server";
import { buildMcpServer } from "@/lib/mcp-server";

const handler = createMcpHandler(() => buildMcpServer());

function autorizado(req: Request): boolean {
  const esperado = process.env.MCP_TOKEN;
  if (!esperado) return false; // sin token configurado, cerrado
  const dado = Buffer.from(req.headers.get("authorization")?.replace(/^Bearer /, "") ?? "");
  const ok = Buffer.from(esperado);
  return dado.length === ok.length && timingSafeEqual(dado, ok);
}

async function handle(req: Request): Promise<Response> {
  if (!autorizado(req)) return new Response("No autorizado", { status: 401 });
  return handler.fetch(req);
}

export { handle as GET, handle as POST, handle as DELETE };
```

`MCP_TOKEN` va en `.env.local` (genera uno con `openssl rand -hex 24`) y en Vercel con `vercel env add MCP_TOKEN --sensitive`. Si usas la clave de demo en `proxy.ts`, excluye `api/mcp` del `matcher` (ver `deploy-vercel.md`).

## 3. stdio (opcional: para que lo use un agente local sin servidor web)

```ts
// scripts/mcp-stdio.ts
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { buildMcpServer } from "@/lib/mcp-server";

serveStdio(() => buildMcpServer());
```

Se ejecuta con `pnpm exec tsx scripts/mcp-stdio.ts` desde la raíz del proyecto (tsx lee el `tsconfig.json` y resuelve el alias `@/`; probado). No importes nada que dependa de Next (`next/headers`, `server-only`). En stdio nunca escribas a stdout con `console.log`: rompe el protocolo; usa `console.error`.

## 4. Probarlo

```bash
# Inspector en modo CLI (sin navegador). Con pnpm dev arriba:
npx @modelcontextprotocol/inspector --cli http://127.0.0.1:3000/api/mcp --transport http \
  --header "Authorization: Bearer $MCP_TOKEN" --method tools/list
npx @modelcontextprotocol/inspector --cli http://127.0.0.1:3000/api/mcp --transport http \
  --header "Authorization: Bearer $MCP_TOKEN" --method tools/call --tool-name buscar_licitaciones --tool-arg query=notebooks
# stdio:
npx @modelcontextprotocol/inspector --cli pnpm exec tsx scripts/mcp-stdio.ts --method tools/list
# Interfaz web del Inspector (para mostrarlo): npx @modelcontextprotocol/inspector

# Claude Code (scope local: solo este proyecto en esta máquina)
claude mcp add --transport http producto http://127.0.0.1:3000/api/mcp --header "Authorization: Bearer $MCP_TOKEN"
claude mcp add producto-stdio -- pnpm exec tsx scripts/mcp-stdio.ts
claude mcp list            # debe decir "✔ Connected"
claude mcp remove producto -s local
```

Para la demo "otro agente usa nuestro producto": `claude -p "Busca licitaciones de notebooks con la herramienta buscar_licitaciones" --allowedTools "mcp__producto__buscar_licitaciones"` (probado: llamó la herramienta y devolvió el id real).

## Seguridad

- **Solo lectura por defecto.** Una herramienta que escribe, paga o envía algo necesita la aprobación de Vicente y pasa por `security`. Marca las de lectura con `readOnlyHint: true`; si alguna escribe, `destructiveHint` según corresponda.
- **Token obligatorio**, comparado en tiempo constante. Sin `MCP_TOKEN` configurado, el endpoint queda cerrado (401), nunca abierto.
- **Valida todo con zod** (largos máximos, regex para códigos, enteros con rango). Nunca pases un argumento a SQL, a un comando o a una URL sin validar.
- **Lo que devuelve la herramienta también es dato para otro agente:** no incluyas secretos, datos personales ni textos de terceros sin marcar. Recorta respuestas largas.
- El servidor de desarrollo escucha solo en `127.0.0.1`. Para que un agente de otra máquina lo use, despliega en Vercel; no expongas la IP de la LAN.

## Trampas

- El Inspector 2.17 pide Node ≥ 24.22.1 (con 24.18 avisa `EBADENGINE` pero funciona).
- `createMcpHandler` atiende los clientes 2025 en modo **sin estado**: `GET` y `DELETE` responden 405. Es lo esperado; no agregues sesiones.
- Las previews de Vercel con Standard Protection devuelven 401 de Vercel antes de llegar a tu código: conecta los agentes a la URL de **producción**.

## Variante v1 (`@modelcontextprotocol/sdk`), si v2 diera problemas

Probada también con el Inspector. Cambia la fábrica y el route handler; la seguridad es igual.

```ts
// Referencia para escribir desde cero el día del evento; no copiar tal cual.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
// En v1, inputSchema es un objeto plano de campos zod: { texto: z.string().max(200) }

async function handle(req: Request): Promise<Response> {
  if (!autorizado(req)) return new Response("No autorizado", { status: 401 });
  const server = buildMcpServerV1();
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  await server.connect(transport);
  return transport.handleRequest(req);
}
```

## Cómo lo verifica el `verifier`

1. Sin token: `curl -s -o /dev/null -w "%{http_code}" -X POST http://127.0.0.1:3000/api/mcp` → `401`.
2. `inspector --cli ... --method tools/list` lista las herramientas con su schema.
3. `tools/call` con argumentos válidos devuelve datos reales; con argumentos inválidos devuelve `isError: true` y no ejecuta nada.
4. `claude mcp list` muestra el servidor `✔ Connected`, y una llamada con `claude -p` usa la herramienta. Deja la salida en `VERIFY.md`.
