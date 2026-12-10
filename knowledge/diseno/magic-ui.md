# Magic UI

Más de 150 componentes animados gratis, pensados como "compañero de shadcn". Fuerte en piezas de landing y en algunas piezas de producto (terminal, ticker de números, lista animada, árbol de archivos). Hay una versión Pro de pago con plantillas y secciones.

Verificado el 30-nov-2026 con magicui.design, pro.magicui.design, el repo `magicuidesign/magicui` y su `registry.json`.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://magicui.design · https://github.com/magicuidesign/magicui |
| Licencia | MIT. Todos los componentes de magicui.design son gratis |
| Pro | https://pro.magicui.design: plantillas (incluye una "AI Agent Template") y más de 50 secciones de landing. **USD 199 pago único** (licencia individual de por vida) |
| Instalación | Registro shadcn: `@magicui/<slug>` |
| Compatibilidad | Tailwind v4 (la versión v3 quedó como legado en `v3.magicui.design`). El sitio corre en Next 16.4, React 19.3, Tailwind 4.3. Los componentes ya traen `"use client"` |
| Animación | `motion` (importa desde `motion/react`), no `framer-motion` |
| Dependencias | La mayoría solo `motion`; `code-comparison` trae `shiki`; `dotted-map` trae `svg-dotted-map`; `globe` trae `cobe` |
| MCP | `npx @magicuidesign/cli@latest install claude` |
| Riesgo de abuso | Medio-alto (muchos efectos de brillo listos para abusar) |

## Instalación

```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add @magicui/number-ticker
pnpm dlx shadcn@latest add @magicui/terminal @magicui/animated-list
```

Se importa desde `@/components/ui/<slug>`.

## Componentes útiles para una demo de agentes

| Componente | Slug | Para qué | Deps |
|---|---|---|---|
| Terminal | `terminal` | Logs del agente, comandos que se escriben solos | ninguna |
| Animated List | `animated-list` | Eventos o tool calls que entran uno a uno | `motion` |
| Number Ticker | `number-ticker` | KPIs que suben (licitaciones encontradas, ahorro) | `motion` |
| File Tree | `file-tree` | Archivos o fuentes que revisó el agente | ninguna |
| Typing Animation | `typing-animation` | Texto que se escribe (simula streaming) | `motion` |
| Text Animate | `text-animate` | Entrada de títulos o respuestas | `motion` |
| Animated Circular Progress Bar | `animated-circular-progress-bar` | Progreso o puntaje | ninguna |
| Animated Beam | `animated-beam` | Diagrama "fuentes → agente → resultado" | `motion` |
| Blur Fade | `blur-fade` | Entrada suave de secciones | `motion` |
| Code Comparison | `code-comparison` | Antes / después de un documento o código | `shiki` |

## Cómo usarlo bien / riesgo de abuso

Efectos que lucen si se usan una vez y con la paleta de la marca, y que delatan "hecho por IA" si se repiten: `border-beam`, `shine-border`, `magic-card`, `neon-gradient-card`, `rainbow-button`, `shimmer-button`, `animated-gradient-text`, `aurora-text`, `sparkles-text`, `meteors`, `particles`, `warp-background`, `retro-grid`, `light-rays`, `confetti`, `cool-mode`.

- Profesional: un `border-beam` en la tarjeta del resultado principal, con el color de acento. Un `number-ticker` en el KPI clave. Un fondo (`dot-pattern` o `flickering-grid`) suave detrás del hero.
- Genérico: `rainbow-button` + `sparkles-text` + `meteors` en la misma pantalla, todas las tarjetas con `magic-card`, gradiente morado a rosado por defecto.

Ojo: `border-beam` de Magic UI no es el paquete npm `border-beam` de libraries.dev. Son librerías distintas con el mismo nombre.
- Sin pills ni eyebrows: `animated-shiny-text` y `animated-gradient-text` se usan en los ejemplos como cápsula sobre el título ("✨ Introducing Magic UI"). Si un ejemplo o una plantilla Pro la trae, quitarla. Un badge solo si muestra un estado real.

## Opinión de Vicente

Pendiente.
