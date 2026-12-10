# Recetas del stack: índice

Recetas cortas para el stack del evento: **Next.js 16 (App Router), React 19, TypeScript, Tailwind v4, pnpm, `@anthropic-ai/sdk`, zod**, con el servidor de desarrollo en `127.0.0.1` (`next dev -H 127.0.0.1`). Verificadas el **4-dic-2026** contra la documentación oficial y, cuando era barato y seguro, en un proyecto desechable en `/tmp`. Cada receta dice qué se probó en la práctica y qué solo se leyó en la documentación.

Solo documentación y comandos: los bloques de código son referencias para escribir desde cero el día del evento, no código pre-hecho para copiar.

| Receta | Cuándo | Tiempo | Probado en la práctica |
|---|---|---|---|
| [deploy-vercel.md](deploy-vercel.md) | Primer deploy antes de la hora 6; deploy continuo; demo con clave | 5 min | `proxy.ts` con clave (local). El deploy no: requiere cuenta |
| [agente-con-herramientas.md](agente-con-herramientas.md) | El agente del producto da varios pasos y la UI muestra la traza en vivo | 30-45 min | Modo sesión de punta a punta, SSE, 400/503; tool use contra una API falsa. Falta una llamada real con key |
| [mcp-server-ts.md](mcp-server-ts.md) | El track pide que otros agentes usen el producto | 20-30 min | Todo: Inspector, stdio, 401, build de producción, llamada real desde Claude Code |
| [supabase-rls.md](supabase-rls.md) | El producto necesita guardar datos en el deploy o login. Incluye la alternativa simple (JSON o `node:sqlite`) | 2-20 min | Helpers de `@supabase/ssr` compilan; SQLite en Next 16. RLS y el proyecto solo desde la documentación |
| [video-demo.md](video-demo.md) | Plan B del pitch: video del camino de la demo | 15 min | Todo: grabación 1440x900, mp4 H.264, cuadro revisado |

Relacionado: el LLM del producto con o sin API key está en [../agentes/llm-modo-sesion.md](../agentes/llm-modo-sesion.md); la API de Claude en detalle, en la skill `claude-api`.

## Lo que más rompe (resumen)

- El modo sesión (`claude -p`) no corre en Vercel: producción necesita `ANTHROPIC_API_KEY`.
- En Next 16, `middleware.ts` se llama `proxy.ts` (función `proxy`).
- El SDK MCP estable es v2 (`@modelcontextprotocol/server`); `@modelcontextprotocol/sdk` es la v1.
- Vercel: disco de solo lectura (nada de SQLite en producción), funciones de máximo 300 s en Hobby, y cambiar una variable exige volver a desplegar.
- Password Protection de Vercel es de pago (Pro, USD 20/mes por proyecto): usa la clave en `proxy.ts`.
- pnpm 11+ corta `pnpm add` con `ERR_PNPM_IGNORED_BUILDS`: `pnpm approve-builds`.
