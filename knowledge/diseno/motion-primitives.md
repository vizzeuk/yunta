# Motion Primitives

Unos 33 componentes de movimiento pequeños y sobrios (texto, números, transiciones, diálogos que se transforman). Es la librería de menor riesgo visual: hace que la interfaz se sienta viva sin "efectos". Está en beta según su README.

Verificado el 30-nov-2026 con el repo `ibelick/motion-primitives` (README, `app/docs/installation/page.mdx`, `public/c/registry.json`) y el índice de registros de shadcn. El sitio devolvió 403 a la lectura automática.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://motion-primitives.com · https://github.com/ibelick/motion-primitives |
| Licencia | MIT. Todo gratis |
| Pro | https://pro.motion-primitives.com (componentes, secciones y plantillas de pago). Precio [sin verificar] |
| Instalación | Registro shadcn por URL o `@motion-primitives/<slug>`; CLI propio `motion-primitives` |
| Compatibilidad | Tailwind v4 (el repo usa `tailwindcss` ^4). React 19 [no lo declara: el repo usa React 18 y Next 15.5]; los componentes son hooks + `motion`, sin APIs removidas en 19 [sin verificar en R19]. Traen `"use client"` |
| Animación | `motion` (importa desde `motion/react`). El registro instala la última versión de `motion` (v14 al 30-nov-2026); el repo se desarrolló con `motion` ^11 [compatibilidad con v14 sin verificar] |
| Dependencias | Solo `motion`; `sliding-number` suma `react-use-measure`. Iconos: `lucide-react` |
| Último commit | 28-sep-2026 |
| Riesgo de abuso | Bajo |

## Instalación

```bash
pnpm add motion lucide-react
pnpm dlx shadcn@latest add "https://motion-primitives.com/c/text-effect.json"
pnpm dlx shadcn@latest add @motion-primitives/animated-number   # namespace del índice oficial
npx motion-primitives@latest add text-effect                     # CLI propio
```

Necesita `lib/utils.ts` con `cn` (lo crea `shadcn init`).

## Componentes útiles para una demo de agentes

| Componente | Slug | Para qué |
|---|---|---|
| Animated Number | `animated-number` | KPI que cambia con resorte |
| Sliding Number | `sliding-number` | Contador, temporizador, montos |
| Text Shimmer | `text-shimmer` ⚠ lint | "Pensando…" / "Consultando Mercado Público…" |
| Text Effect | `text-effect` | Respuesta del agente que entra por palabra o letra |
| Animated Group | `animated-group` ⚠ lint | Lista de pasos o resultados con entrada escalonada |
| Transition Panel | `transition-panel` | Cambiar entre pasos o vistas sin saltos |
| Text Scramble / Text Loop | `text-scramble`, `text-loop` | Estados que rotan ("Leyendo… Comparando… Listo") |
| Morphing Dialog / Disclosure | `morphing-dialog`, `disclosure` | Abrir el detalle de una tool call o una fuente |
| In View | `in-view` | Animar al entrar en pantalla |

Lista completa: accordion, animated-background, animated-group, animated-number, border-trail, carousel, cursor, dialog, disclosure, dock, glow-effect, image-comparison, in-view, infinite-slider, magnetic, morphing-dialog, morphing-popover, progressive-blur, scroll-progress, sliding-number, spinning-text, spotlight, text-effect, text-loop, text-morph, text-roll, text-scramble, text-shimmer-wave, text-shimmer, tilt, toolbar-dynamic, toolbar-expandable, transition-panel.

## Cómo usarlo bien / riesgo de abuso

- Profesional: `text-shimmer` para el estado del agente, `animated-group` para la traza, `sliding-number` en el KPI. Duraciones cortas (150-300 ms).
- Genérico: animar todo al entrar (cada párrafo con `text-effect`), `glow-effect` y `border-trail` en todas las tarjetas.
- Los únicos con riesgo de abuso son `glow-effect`, `border-trail` y `spotlight`.

## Opinión de Vicente

Pendiente.

## ⚠ Lint (visto en el simulacro 4b)
`text-shimmer` (línea ~21) y `animated-group` (línea ~128) crean componentes dentro del render (`motion.create(...)`) y fallan la regla `react-hooks/static-components`, que el verifier trata como FAIL. Al instalarlos, mueve la creación del componente fuera del render (a nivel de módulo o con `useMemo` sobre el tag) y corre `pnpm lint` antes de entregar.
