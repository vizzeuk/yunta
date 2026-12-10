# affectUI

"Agent-ready React UI for AI products": 270 componentes, pantallas, bloques, ilustraciones y efectos **para el producto de agentes en sí** (no para la landing). Cada ítem es un solo archivo `.tsx` con sus estilos adentro: **sin Tailwind, sin librería de animación, sin dependencias**. Encontrado con seguridad: el sitio y el repo coinciden.

Verificado el 30-nov-2026 con affectui.com, `https://www.affectui.com/llms.txt`, `https://www.affectui.com/r/registry.json` y el repo `flohoeller/affectui`.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://www.affectui.com · https://github.com/flohoeller/affectui (autor: flohoeller) |
| Licencia | Mixta. **75 ítems gratis MIT**; los otros 195 son **affectUI Pro, pago único desde USD 249** |
| Instalación | shadcn CLI por URL `https://www.affectui.com/r/<slug>.json`, o copiar el archivo. El archivo queda en `components/ui` |
| Compatibilidad | React 19, modo oscuro y reduced motion incorporados. Traen `"use client"`. No usan Tailwind, así que no chocan con v4; el color se ajusta con variables CSS |
| Variantes | Cada ítem gratis tiene `<slug>` y `<slug>-clean` (estilo "clean": tarjeta blanca con sombras finas, sin bandeja) |
| MCP / IA | Servidor MCP, `llms.txt`, prompts y una skill gratis para Claude Code (skills Pro aparte) |
| Riesgo de abuso | Bajo en componentes; medio en ilustraciones con brillo |

## Instalación

```bash
pnpm dlx shadcn@latest add https://www.affectui.com/r/tool-call-card.json
pnpm dlx shadcn@latest add https://www.affectui.com/r/thinking-loader.json
```

Nombre corto: en `components.json` → `"registries": { "@affectui": "https://www.affectui.com/r/{name}.json" }` y luego `pnpm dlx shadcn@latest add @affectui/<slug>`. Los ítems Pro piden `AFFECTUI_TOKEN` como header `Authorization: Bearer`; sin token responden 401. No usar Pro sin preguntar a Vicente, y nunca escribir el token en archivos del repo.

## Componentes gratis útiles para una demo de agentes

| Componente | Slug | Para qué |
|---|---|---|
| Tool Call Card | `tool-call-card` | Una tool call en una línea: timer en vivo, estado, resumen; se abre con argumentos y resultado en JSON. `ToolCallGroup` agrupa ("Used 3 tools · 2.4s") |
| Thinking Loader | `thinking-loader` | Píldora de "trabajando" con spinner y etiqueta que rota por fases |
| Decision Inbox | `decision-inbox` | Decisiones abiertas con dos respuestas rápidas (humano en el loop) |
| Email Draft | `email-draft` | Borrador escrito por el agente para revisar, editar y enviar |
| Smart Recommendation | `smart-recommendation` | Sugerencia con nivel de confianza, alternativas y deshacer |
| Message Actions | `message-actions` | Barra bajo la respuesta: copiar, regenerar, versiones |
| Number Ticker | `number-ticker` | Números tipo odómetro |
| Shimmer Loader / Skeleton | `shimmer-loader`, `skeleton` | Carga con un solo barrido de luz; texto "Thinking…" |
| Tree View | `tree-view` | Archivos o jerarquías |
| Code Block | `code-block` | Código con copiar y líneas resaltadas |
| Progress Tracker | `progress-tracker` | Checklist con barra que avanza y ticks que se dibujan |
| Notification Stack | `notification-stack` | Avisos apilados |
| Text Reveal | `text-reveal` | Texto que aparece por palabra |
| Agent Team (ilustración) | `agent-team` | Un prompt que se ramifica en tres agentes con rol y herramientas |

Los componentes "Agents" grandes (`agent-crew`, `agent-inbox`, `agent-graph`, `agent-handoff`, `agent-flame-graph`, `agent-checkpoints`, `agent-findings`, `agent-fleet`…) son **Pro**.

## Cómo usarlo bien / riesgo de abuso

- Profesional: `tool-call-card` + `thinking-loader` + `decision-inbox` cuentan la historia del agente sin ningún efecto. Ajustar las variables CSS a la paleta del producto.
- Mezclarlo con shadcn: funciona, pero son dos sistemas visuales (radios, sombras, tipografía). Elegir una variante (`-clean` suele combinar mejor con shadcn) y alinear tokens.
- Riesgo medio: ilustraciones `glow-cloud`, `enrichment-orbit`, `model-orbit`, `integration-beam` (pulsos de luz). Una por landing.

## Opinión de Vicente

Pendiente.
