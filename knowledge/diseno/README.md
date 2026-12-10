# Librerías de diseño: índice

Catálogo de librerías de componentes y animación para el stack del evento: **Next.js 16 (App Router), React 19, Tailwind CSS v4, shadcn/ui, `motion`, TypeScript, pnpm**. Verificado el **30-nov-2026** en sitios oficiales, repos, npm y el índice de registros de shadcn (`https://ui.shadcn.com/r/registries.json`). Lo no comprobado está marcado `[sin verificar]`. Nombres de paquetes, comandos y URLs se copian tal cual.

**Antes de diseñar o pulir una landing o la pantalla principal:** lee [patrones-landing.md](patrones-landing.md). Tiene la lista de señales de diseño hecho por IA, la estructura de 9 landings reales (Notion, Duolingo, Sanity, Vercel, Buk, Linear, Stripe, Raycast, Fintoc), una tabla con qué poner en lugar de cada patrón genérico y la receta de landing para 24 h.

**Antes de diseñar o pulir cualquier pantalla de producto (app, dashboard, consola del agente):** lee [patrones-app.md](patrones-app.md). Tiene el diagnóstico de Cuadra (por qué se veía como un admin genérico), la lista de señales de app genérica, cómo resuelven sus pantallas Ramp, Mercury, Cursor, Linear, Attio, Stripe y Vercel, 5 patrones para pantallas de agentes (bandeja, antes/después, traza, aprobación, resultado), la prueba del extraño y la receta de 24 h con Cuadra rehecha.

**Regla del evento:** se pueden usar librerías públicas (paquetes npm, registros shadcn, código copiado de sitios públicos). No se puede traer código propio pre-hecho. Aquí solo hay documentación y comandos, ningún componente nuestro.

## Comparación

TW4 = Tailwind v4 · R19 = React 19. "Riesgo de abuso" = qué tan fácil es que se vea genérico si se usa sin criterio (no significa "prohibido").

| Librería | Licencia | Instalación | TW4 / R19 | Fuerte en | Riesgo de abuso | Archivo |
|---|---|---|---|---|---|---|
| shadcn/ui | MIT, gratis | CLI `shadcn add <slug>` | Sí / Sí | Base: forms, tablas, diálogos, `sonner`, `command`, `chart`, y ahora `trace` + `message` para agentes | Bajo | [shadcn.md](shadcn.md) |
| Magic UI | MIT gratis · Pro USD 199 único | Registro `@magicui/<slug>` | Sí / Sí | `terminal`, `number-ticker`, `animated-list`, `file-tree`, efectos de landing | Medio-alto | [magic-ui.md](magic-ui.md) |
| Aceternity UI | Gratis los componentes · All-Access USD 169 (1 año) / 199 (vida) | Registro `@aceternity/<slug>` (salud "degraded") | **Exige** TW4 y R19 | Heros y fondos; `multi-step-loader`, `timeline`, `terminal` | Alto | [aceternity.md](aceternity.md) |
| React Bits | MIT + Commons Clause · Pro desde USD 129 único | Registro `@react-bits/<Nombre>-TS-TW` | Sí (variante TW) / Sí | Texto animado, contadores, fondos WebGL, sección Micro | Alto (fondos, cursores) | [react-bits.md](react-bits.md) |
| Motion Primitives | MIT · Pro aparte (precio [sin verificar]) | Registro por URL o `@motion-primitives/<slug>` | Sí / no declarado (repo en R18) | Micro-interacciones de texto, números y paneles | Bajo | [motion-primitives.md](motion-primitives.md) |
| Cult UI | MIT, todo gratis (Pro discontinuado) | Registro `@cult-ui/<slug>` | Sí / Sí | `terminal-animation`, `prompt-composer`, familia `halo-*` | Medio | [cult-ui.md](cult-ui.md) |
| Animate UI | MIT + Commons Clause | npm `@animate-ui/react` + CLI que anima tus shadcn; registro `@animate-ui` (íconos) | — / **Exige** R19 y `motion` ^14 | Animar shadcn existente, textos, íconos animados | Bajo | [animate-ui.md](animate-ui.md) |
| libraries.dev | MIT gratis (npm) · Pro USD 9/mes | npm (`pnpm add thinking-orbs`) | Sin Tailwind / R ≥ 18; sin `"use client"` | Estados de agente: `thinking-orbs`, `voice-ring`, `bot-avatars` | Alto en `border-beam`, `distortion-waves`, `metal-fx` | [libraries-dev.md](libraries-dev.md) |
| affectUI | 75 ítems MIT · Pro desde USD 249 único | Registro por URL `https://www.affectui.com/r/<slug>.json` | Sin Tailwind ni deps / Sí | UI del producto de agentes: `tool-call-card`, `thinking-loader`, `decision-inbox` | Bajo | [affect-ui.md](affect-ui.md) |
| Bencho | 43 bloques MIT · resto Pro €99/año o €129 único | Copiar `.tsx` + `.css`; MCP solo Pro | Sin Tailwind / [sin verificar]; usa `framer-motion`; sin `"use client"` | Micro-interacciones: `slide-confirm`, `step-player`, `toast-stack` | Bajo-medio | [bencho.md](bencho.md) |
| 21st.dev | Por componente · 2 copias/día gratis · Builder USD 6/mes | `shadcn add "https://21st.dev/r/<autor>/<slug>?api_key=$API_KEY_21ST"` | Varía por autor | Buscar piezas puntuales; Agent Elements (tool cards) | Variable | [21st-dev.md](21st-dev.md) |

## Inspiración y recursos

No son librerías de componentes: no cuentan entre las librerías del proyecto. Las de pago necesitan permiso de Vicente.

| Recurso | Qué es | Gratis / pago | Cómo se usa | ¿El agente lo usa solo? | Archivo |
|---|---|---|---|---|---|
| Scrolltide | Prompts con el código completo dentro (heros, landings, 3D, scroll); la mayoría para Vite + `framer-motion` | 8 plantillas gratis sin cuenta · Monthly USD 39/mes · Yearly USD 144 · Lifetime USD 299. Sin reembolsos | Copiar el prompt y **adaptarlo** (no pegarlo tal cual) a Next + `motion` | Solo las 8 gratis, como referencia; MCP exige Yearly o Lifetime | [scrolltide.md](scrolltide.md) |
| Scroll Shaders | 117 fondos con shader WebGL2 en 11 estilos, `.tsx` sin dependencias o MP4 | Gratis solo mirar · Monthly USD 29/mes · Yearly USD 129 · Lifetime USD 239 | Copiar el componente detrás del hero | No (código de pago). Alternativa gratis: `@paper-design/shaders-react` (Apache-2.0) | [scrollshaders.md](scrollshaders.md) |
| Refero Styles | Sistemas de diseño de productos reales con DESIGN.md y `@theme` de Tailwind v4 | Gratis sin cuenta (el MCP de Refero es de pago) | Sacar escala, espaciado y reglas; paleta propia | **Sí**: el DESIGN.md completo sale con WebFetch | [inspiracion.md](inspiracion.md) |
| footer.design | Galería de footers (capturas + sitio real) | Gratis | Solo referencia visual | Sí (WebFetch), sin código | [inspiracion.md](inspiracion.md) |
| cta.gallery | Galería de CTAs por tipo | Gratis | Solo referencia visual | Sí (WebFetch), sin código | [inspiracion.md](inspiracion.md) |
| Patrones de landing | Señales de diseño hecho por IA, 9 landings reales analizadas por sección y receta de 24 h | Propio (observado el 1-dic-2026) | Lista de revisión antes de entregar y patrones para copiar | **Sí**, es obligatorio para la landing y la pantalla principal | [patrones-landing.md](patrones-landing.md) |
| Patrones de app | Señales de app genérica, apps reales (Ramp, Mercury, Cursor, Linear, Attio, Stripe, Vercel), 5 patrones de pantallas de agentes, prueba del extraño y receta de 24 h | Propio (observado el 3-dic-2026) | Lista de revisión y layouts para implementar | **Sí**, es obligatorio para toda pantalla de producto | [patrones-app.md](patrones-app.md) |

Todas las que usan animación JS importan desde `motion/react` (verificado en Magic UI, Aceternity, Motion Primitives, Cult UI y React Bits), salvo Bencho (`framer-motion`) y libraries.dev / affectUI (sin librería de animación). `motion` va en v14 al 30-nov-2026.

## Para qué usar cuál

| Necesidad | Primera opción | Alternativa |
|---|---|---|
| Componentes base (botones, formularios, tablas, diálogos, toasts, command palette, gráficos) | shadcn | — |
| Traza del agente, tool calls, mensajes | shadcn `trace` + `message` | affectUI `tool-call-card`; AI Elements (`@ai-elements/tool`) si el backend usa AI SDK; 21st Agent Elements |
| Estado "pensando" | motion-primitives `text-shimmer` | affectUI `thinking-loader`; libraries.dev `thinking-orbs` (más protagonista) |
| Agente de voz (ElevenLabs) | libraries.dev `voice-ring` | libraries.dev `voice-glow`; React Bits `VoicePill-TS-TW` |
| Identidad de cada agente/subagente | libraries.dev `bot-avatars` | shadcn `avatar` |
| Micro-animaciones (texto, números, paneles) | motion-primitives | animate-ui (anima todos los shadcn de una vez) |
| KPIs / contadores | Magic UI `number-ticker` | motion-primitives `sliding-number`; Cult UI `rolling-number` |
| Terminal / logs | Magic UI `terminal` | Cult UI `terminal-animation`; Aceternity `terminal` |
| Pantalla de "trabajando" paso a paso | Aceternity `multi-step-loader` | Bencho `step-player`; shadcn `trace` |
| Confirmación humana antes de actuar | Bencho `slide-confirm` | React Bits `SlideCommit-TS-TW` / `HoldButton-TS-TW`; affectUI `decision-inbox` |
| Momento hero de la landing | Aceternity o Magic UI (un efecto) | React Bits (un fondo WebGL); Cult UI `hero-*` |
| Fondo con shader detrás del hero (mesh, grain, dither, liquid metal) | Paper Shaders `@paper-design/shaders-react` (gratis) | Scroll Shaders (pago, solo con permiso de Vicente); React Bits (fondo WebGL) |
| Hero de video o scroll para un producto visual | Scrolltide, una plantilla gratis adaptada | Aceternity o Magic UI |
| Dirección visual y tokens del tema al inicio | Refero Styles (DESIGN.md de 1-2 productos parecidos) | — |
| Footer o CTA final de la landing | cta.gallery / footer.design como referencia + shadcn | — |
| Pieza muy específica que no está | 21st.dev | — |

## Combinaciones recomendadas

Pocas librerías y coherentes entre sí (normalmente 2-3 además de shadcn) y una sola de animación (`motion`).

| Producto | Combinación |
|---|---|
| Agente de voz | shadcn + libraries.dev (`voice-ring` protagonista, `thinking-orbs`, `bot-avatars`) + motion-primitives (texto y números) |
| Dashboard / consola de agentes | shadcn (`trace`, `table`, `chart`, `sonner`) + affectUI (`tool-call-card`, `decision-inbox`) + animate-ui (`animate all`) |
| Landing + demo de producto | shadcn + Aceternity **o** Magic UI (un hero: `background-beams`, `spotlight` o `border-beam` con la paleta) + motion-primitives (micro-interacciones) |
| Landing con fondo de shader | Tokens desde Refero Styles + shadcn + Paper Shaders (un `MeshGradient` o `GrainGradient` con la paleta, solo en el hero) + motion-primitives |
| Producto con acciones sensibles (pagos, trámites) | shadcn + Bencho (`slide-confirm`, `toast-stack`) + Magic UI (`number-ticker`) + libraries.dev `distortion-waves` solo en la confirmación final |

## Reglas para los agentes

1. **Base siempre shadcn.** Primero los tokens del tema (`--background`, `--primary`, `--radius`) con la paleta del producto; después las librerías.
2. **Sé ambicioso.** Degradados, glow, beams, aurora, shaders y orbes se usan, como en los buenos SaaS (Linear, Vercel, Stripe, Raycast): con intención y con la paleta de la marca. Cada pantalla clave debe tener 1 o 2 momentos memorables (un hero con efecto, la traza del agente animada, un número que sube). Contención es 1-2 efectos protagonistas por pantalla, no cero.
3. **Profesional vs. genérico.** Profesional: un degradado contenido en el hero con los colores de la marca, un efecto que acompaña al dato principal. Genérico: degradado morado a rosado por defecto, ✨ y robots, etiquetas "AI-powered", todas las tarjetas brillando, varios fondos animados juntos, colores de la demo sin tocar.
4. **Sin pills ni eyebrows.** Nada de cápsulas redondeadas sobre los títulos ("✨ New · Introducing X", "Powered by AI", "v2.0 is live →") ni badges decorativos. Un badge solo si muestra un estado real ("En curso", "3 pendientes", "Error"). Si un componente de hero o una plantilla trae la cápsula, quitarla. Los eyebrows de texto (etiqueta en mayúsculas sobre un título) nunca van en el hero, y como máximo en 1-2 secciones de la página, solo si agregan información.
5. **Pocas librerías y coherentes entre sí** (normalmente 2-3 además de shadcn) y una sola de animación (`motion`). Evitar sumar `gsap` o `framer-motion` aparte si hay alternativa con `motion`.
6. **Revisar antes de instalar:** compatibilidad (TW4, R19, `"use client"`), dependencias pesadas (`three`, `ogl`, `gsap`, `shiki`) y licencia. Ver el archivo de la librería. En Next App Router, todo lo que anima va en un componente cliente; los paquetes sin `"use client"` (libraries.dev, Bencho) se importan desde un archivo que lo tenga.
7. **Recolorear siempre.** Ningún componente queda con los colores de su demo.
8. **Movimiento reducido.** Envolver la app en `<MotionConfig reducedMotion="user">` (de `motion/react`); los fondos WebGL con alternativa estática bajo `prefers-reduced-motion`.
9. **Rendimiento.** Un solo canvas WebGL por pantalla; cargarlo con `next/dynamic` y `ssr: false` desde un componente cliente.
10. **Verificar con capturas** en 1440×900 y 390×844, también con movimiento reducido. Mirar alineación, contraste, cortes de texto y que el efecto no tape el dato.
11. **Revisión contra señales de IA.** Antes de construir o pulir una landing o la pantalla principal, el designer revisa la captura (1440×900 y 390×844) con la lista "Señales de diseño hecho por IA" de [patrones-landing.md](patrones-landing.md): ninguna señal en el hero y como máximo 2 en el resto, sin ninguna marcada con ★. Las que queden se anotan en una línea de `PROGRESS.md` con su motivo.
12. **Revisión de pantallas de producto.** Antes de construir o pulir cualquier pantalla de producto, revísala contra las dos listas de señales ([patrones-landing.md](patrones-landing.md), sección 1, y [patrones-app.md](patrones-app.md), sección 1) y pásale la prueba del extraño ([patrones-app.md](patrones-app.md), sección 4) con un subagente sin contexto. En la pantalla inicial no puede quedar ninguna señal con ★. Las señales que queden y las respuestas de la prueba se anotan en una línea de `PROGRESS.md`.
13. **Pago y secretos.** No comprar planes Pro sin preguntar a Vicente. Nunca escribir API keys o tokens (21st, affectUI) en archivos: variables de entorno.

## Pendiente

- Opinión de Vicente en cada archivo.
- Precio de Motion Primitives Pro y de los planes anual / Lifetime de libraries.dev.
- Confirmar qué acordeón de Bencho adaptó Vicente (`image-accordion` es MIT; `faq-accordion` y `pill-accordion` son Pro).
- Precios de Refero Pro y Lifetime (no están en las docs).
- Si un repo público de hackathon cuenta como "redistribución" en Scrolltide y Scroll Shaders.
