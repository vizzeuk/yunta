# Bencho

"Interactive UI library for AI agents": unos 190 bloques de micro-interacciones en React (sliders, loaders, toasts, confirmaciones, islas dinámicas), cada uno con sonidos opcionales. Vicente ya adaptó bloques de aquí (Accordion, CardSwap, Carousel, Compare, Counter, StepPlayer, ToastStack, SlideConfirm, Toggle, Tilt, etc.).

Verificado el 30-nov-2026 con bencho.dev (es una SPA: se leyó el bundle JS público, páginas de bloques y la FAQ). El repo citado en el sitio (`github.com/lorenzo04us/Bencho`) no es público o no existe (404).

## Resumen

| Ítem | Valor |
|---|---|
| Sitio | https://bencho.dev |
| Licencia | **Mixta, no todo es MIT**: 43 bloques son "Free under MIT"; el resto está bajo la **licencia Bencho Pro** ("úsalo en lo que construyas, pero no redistribuyas el bloque") |
| Pro | **€99 al año** o **€129 pago único ("Forever")**. Incluye todos los bloques Pro, el MCP y herramientas extra |
| Instalación | Copiar y pegar: cada bloque es un `.tsx` + un `.css` propio. El sitio muestra el `npm install` de sus dependencias y un "Copy prompt" para el agente. MCP (`claude mcp add --transport http bencho "<url con key>"`) solo con Pro |
| Compatibilidad | **Sin Tailwind** (CSS propio por bloque). Los bloques importan **`framer-motion`**, no `motion`. **No traen `"use client"`**: agregarlo arriba en Next App Router. React 19 [sin verificar explícito; el sitio es Vite + React] |
| Dependencias | `framer-motion`, `lucide-react`; algunos `liquid-gooey` (de libraries.dev). Varios no tienen dependencias |
| Riesgo de abuso | Bajo-medio |

## Instalación

1. Abrir el bloque (`https://bencho.dev/blocks/<slug>`), pestaña Code, copiar `.tsx` y `.css` a `components/bencho/`.
2. Instalar lo que indica la pestaña Install. Para no sumar `framer-motion` aparte, cambiar `from "framer-motion"` por `from "motion/react"` (misma API) y usar el `motion` del proyecto. Con pnpm, importar `framer-motion` sin declararlo falla aunque venga dentro de `motion`.
3. Agregar `"use client";` en la primera línea.
4. Uso según el sitio: `import { StepPlayer } from "./StepPlayer"; import "./StepPlayer.css";`

## Licencia de los bloques que usa Vicente

| Bloque adaptado | Slug en bencho.dev | Licencia |
|---|---|---|
| CardSwap | `card-swap` | MIT |
| Carousel | `carousel` | MIT |
| Compare | `image-compare` | MIT |
| Counter | `rolling-counter` | MIT |
| StepPlayer | `step-player` | MIT |
| ToastStack | `toast-stack` | MIT |
| SlideConfirm | `slide-confirm` | MIT |
| Toggle | `liq-toggle` | MIT |
| Tilt | `tilt` | MIT |
| Accordion | `image-accordion` es MIT; `faq-accordion` y `pill-accordion` son **Pro** | Confirmar cuál se adaptó |

Bloques MIT completos (43): huddle, card-swap, asset-swap, stacked-bars, wake-slider, ascii-wake, context-meter, slingshot, rolling-counter, toast-stack, folding-bill, emoji-reactions, heat-word, image-compare, like, signature, voice-note, eye-tracker, time-scrubber, particles, label-input, one-time-code, generate, step-player, todo-tower, image-accordion, glass-bubble, action-node, magnet-select, slide-confirm, picker, checklist, carousel, palette, liq-toggle, dock, sound, pull, aspect, tilt, drag-ball, seek, liq-create.

**Regla del evento:** no se puede traer código propio pre-hecho. Las versiones adaptadas por Vicente cuentan como código propio: durante la hackathon, volver a copiar desde bencho.dev (librería pública) en vez de traer sus adaptaciones. Confirmar con la organización si hay dudas.

## Componentes útiles para una demo de agentes

| Bloque | Slug | Licencia | Para qué |
|---|---|---|---|
| Slide to confirm | `slide-confirm` | MIT | Confirmación humana antes de una acción irreversible del agente |
| Step player | `step-player` | MIT | Progreso por pasos que se reproduce |
| Toast stack | `toast-stack` | MIT | Notificaciones apiladas de lo que hizo el agente |
| Context meter | `context-meter` | MIT | Medidor de contexto / tokens usados |
| Checklist | `checklist` | MIT | Tareas del agente que se van completando |
| Action node | `action-node` | MIT | Nodo de acción en un flujo |
| Rolling counter | `rolling-counter` | MIT | Números que ruedan |
| Generate | `generate` | MIT | Botón "Generar" con estado |
| Thinking / Thinking loader / Trace loader | `thinking`, `thinking-loader`, `trace-loader` | Pro | Estados de "pensando" |
| Tree view / Command bar / Progress tracker | `tree-view`, `command`, `progress-tracker` | Pro | Árbol, paleta de comandos, progreso |

## Cómo usarlo bien / riesgo de abuso

- Profesional: una micro-interacción en el momento clave (confirmar, completar) y el resto quieto. Los sonidos solo si la demo es con audio y con volumen bajo.
- Genérico: diez bloques distintos en una pantalla, cada uno con su propio lenguaje de movimiento.
- Como cada bloque trae su CSS, revisar colores, radios y tipografía contra los tokens de shadcn del proyecto.

## Opinión de Vicente

Pendiente.
