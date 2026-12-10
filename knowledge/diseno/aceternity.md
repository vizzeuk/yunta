# Aceternity UI

Más de 100 componentes gratis muy vistosos (fondos, heros, tarjetas 3D) y un catálogo de pago grande (bloques, plantillas, páginas, "interactions"). Es la librería que más rápido da un hero llamativo, y también la que más rápido hace que todo se vea igual a mil landings.

Verificado el 30-nov-2026 con ui.aceternity.com (`/installation`, `/docs/cli`, `/pricing`, `/licence`) y su registro.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio | https://ui.aceternity.com (sin repo público) |
| Licencia | Mixta. Componentes de `/components` gratis (licencia de los gratis [sin verificar]; la página `/licence` cubre Aceternity UI Pro: uso ilimitado en productos finales, prohibido redistribuir o revender) |
| Pago | All-Access: **USD 169** licencia de 1 año, **USD 199** de por vida, USD 1.590 equipo de 10. Pago único. Incluye 200+ bloques, 15+ plantillas, 5 páginas, 19 interactions |
| Instalación | Registro shadcn: `@aceternity/<slug>` o URL `https://ui.aceternity.com/registry/<slug>.json` |
| Compatibilidad | La página de instalación pide **React 19 y Tailwind v4** (hay guía aparte para proyectos viejos v3). Los componentes traen `"use client"` |
| Animación | `motion` (importa desde `motion/react`). Sin shadcn: `npm i motion clsx tailwind-merge` + `lib/utils.ts` |
| Dependencias | `motion`; varios traen `@tabler/icons-react`; `code-block` trae `react-syntax-highlighter`; `file-upload` trae `react-dropzone`; globos y fondos 3D traen `three` / `@react-three/fiber` [sin verificar por componente] |
| Salud del registro | **"degraded"** en el índice de shadcn al 30-nov-2026 ("Sampled registry items are failing validation"). Revisar cada instalación |
| Riesgo de abuso | Alto |

## Instalación

```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add @aceternity/timeline
pnpm dlx shadcn@latest add https://ui.aceternity.com/registry/bento-grid.json   # equivalente por URL
pnpm dlx shadcn@latest list @aceternity
```

Si el namespace no resuelve, agregar en `components.json` → `"registries": { "@aceternity": "https://ui.aceternity.com/registry/{name}.json" }`.

## Componentes útiles para una demo de agentes

| Componente | Slug | Para qué | Deps |
|---|---|---|---|
| Multi Step Loader | `multi-step-loader` | Pantalla de "el agente está trabajando" paso a paso | `motion`, `@tabler/icons-react` |
| Timeline | `timeline` | Historial de lo que hizo el agente o del trámite | `motion` |
| Terminal | `terminal` | Logs y comandos | ninguna |
| Text Generate Effect | `text-generate-effect` | Respuesta que aparece palabra a palabra | `motion` |
| Typewriter Effect | `typewriter-effect` | Titular que se escribe | `motion` |
| Stateful Button | `stateful-button` | Botón con estados cargando → listo | ninguna |
| Loader | `loader` | Indicadores de carga | ninguna |
| Code Block | `code-block` | JSON de una tool call, código generado | `react-syntax-highlighter` |
| File Upload | `file-upload` | Subir documentos para el agente | `react-dropzone`, `motion` |
| Placeholders And Vanish Input | `placeholders-and-vanish-input` | Input de prompt con ejemplos rotando | `motion` |
| Encrypted Text | `encrypted-text` | Revelar un dato "descifrado" | `motion` |

## Cómo usarlo bien / riesgo de abuso

Componentes de alto riesgo de abuso (úsalos como el único momento protagonista de una pantalla, nunca combinados): `aurora-background`, `background-beams`, `background-beams-with-collision`, `background-gradient`, `background-gradient-animation`, `sparkles`, `meteors`, `glowing-stars-effect`, `shooting-stars-and-stars-background`, `vortex`, `wavy-background`, `lamp-effect`, `spotlight`, `google-gemini-effect`, `hover-border-gradient`, `moving-border`, `glowing-effect`.

- Profesional: un `background-beams` o `spotlight` tenue en el hero, recoloreado con la paleta, y el resto de la app sobria con shadcn. `multi-step-loader` con los pasos reales del agente.
- Genérico: aurora + sparkles + moving-border en la misma vista, colores de la demo (violeta/cian) sin tocar, tarjetas 3D que se inclinan en una app de gobierno.
- Sin pills ni eyebrows: si una sección hero, bloque o plantilla trae una cápsula sobre el título ("New · Introducing…", "Powered by AI"), eliminarla. Un badge solo si muestra un estado real.

## Opinión de Vicente

Pendiente.
