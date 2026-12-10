# Cult UI

Unos 150 componentes animados compatibles con shadcn, todos gratis. Tiene piezas pensadas para productos de IA (`prompt-composer`, `terminal-animation`, `ai-instructions`, `agent-suggest-card-stack`) y la familia `halo-*` (input, toast, progress, tabs…) con un estilo pulido de producto.

Verificado el 30-nov-2026 con cult-ui.com (`/docs/installation`), pro.cult-ui.com, el repo `nolly-studio/cult-ui` y su `registry.json`.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://www.cult-ui.com · https://github.com/nolly-studio/cult-ui |
| Licencia | MIT. "154 animated components, all free" |
| Pro | **Cult Pro ya no se vende**; sus 58 componentes Pro pasaron gratis al registro. Las plantillas Pro quedan solo para compradores antiguos |
| Instalación | Registro shadcn `@cult-ui/<slug>` o URL `https://www.cult-ui.com/r/<slug>.json` |
| Compatibilidad | Sitio en Next 16.3, React 19.2, Tailwind 4.2. Requiere proyecto con shadcn |
| Animación | `motion` (^12 en el sitio; importa desde `motion/react`). La descripción del registro dice "Framer Motion", pero las dependencias reales son `motion` |
| Dependencias | `motion`, `lucide-react`; algunos `@base-ui/react`, `react-use-measure`, `sonner`, `@hugeicons/react`; `prompt-composer` trae `@paper-design/shaders-react` |
| Riesgo de abuso | Medio |

## Instalación

```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add @cult-ui/terminal-animation
pnpm dlx shadcn@latest add @cult-ui/halo-toast @cult-ui/halo-progress
pnpm dlx shadcn@latest search @cult-ui --query card
pnpm dlx shadcn@latest add https://www.cult-ui.com/r/halo-button.json   # por URL, cualquier versión del CLI
```

## Componentes útiles para una demo de agentes

| Componente | Slug | Para qué | Deps |
|---|---|---|---|
| Terminal Animation | `terminal-animation` | Comandos tipeados, escenarios en pestañas | `@radix-ui/react-slot`, `@radix-ui/react-use-controllable-state` |
| Prompt Composer | `prompt-composer` | Input de prompt con estado de carga | `@base-ui/react`, `@paper-design/shaders-react`, `motion` |
| Rolling Number | `rolling-number` | Contadores y montos | `motion` |
| Halo Toast | `halo-toast` | Toasts pulidos sobre `sonner` | `sonner`, `motion` |
| Halo Progress | `halo-progress` | Progreso determinado e indeterminado | `@base-ui/react`, `motion` |
| Dynamic Island | `dynamic-island` | Estado del agente estilo iPhone (escuchando, pensando, listo) | `motion` |
| Agent Suggest Card Stack | `agent-suggest-card-stack` | Sugerencias del agente | ninguna |
| AI Instructions | `ai-instructions` | Gestionar instrucciones del agente | hugeicons |
| Code Block | `code-block` | Código con pestañas y copiar | `motion` |
| Expandable / Side Panel | `expandable`, `side-panel` | Detalle de un paso o fuente | `motion`, `react-use-measure` |
| Kanban Board / Timer | `kanban-board`, `timer` | Tareas del agente, cuenta regresiva | `motion` / cva |

## Cómo usarlo bien / riesgo de abuso

Riesgo de abuso alto: `ai-blob-warp`, `bg-animated-gradient`, `glow-button`, `cosmic-button`, `gradient-heading`, `border-beam-*`, `hero-liquid-metal`, `hero-dithering`, `shader-lens-blur`, `distorted-glass`, `fluid-ai-workloads`.

- Profesional: la familia `halo-*` en todo el producto da consistencia. Un `hero-dithering` o `hero-color-panel` en la landing, con la paleta.
- Genérico: mezclar `cosmic-button`, `glow-button` y `neumorph-button` en la misma vista.
- Sin pills ni eyebrows: `neumorph-eyebrow` y `halo-badge` se prestan para cápsulas decorativas sobre títulos. Si un hero o ejemplo trae una cápsula, quitarla; `halo-badge` solo para un estado real (ej.: "En curso", "3 pendientes").

## Opinión de Vicente

Pendiente.
