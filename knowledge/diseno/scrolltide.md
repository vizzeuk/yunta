# Scrolltide

Biblioteca de **prompts** para sitios con scroll, 3D y video. Cada plantilla es un prompt largo ("rebuild prompt") que se pega en un agente (Claude Code, Cursor, v0) y que **trae el código fuente completo de cada archivo** dentro del texto. No es un paquete npm ni un registro shadcn. Los planes pagos agregan descarga del código en `.zip` y un MCP.

Verificado el 30-nov-2026 con scrolltide.co (portada, `/pricing`, `/faq`, `/free`, `/mcp`, `/terms`), el catálogo que carga la portada y una copia anónima del prompt gratis `aurora`.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio | https://www.scrolltide.co |
| Qué es | Colección de prompts con código incluido (no librería de componentes). También vende shaders (MP4, imagen fija o componente) |
| Tamaño real | El sitio muestra 167 plantillas, 132 componentes, 172 shaders, 28 secciones y 14 pantallas de UI. **No encontré** las cifras "600+ prompts" ni "200+ componentes" en el sitio |
| Gratis | **8 plantillas** (todas heros o landings): Otis, SELENE, NAÏADE, Glacier, Fluxora, Visor, Monsoon, Aurora. El prompt gratis se copia **sin cuenta** (probado con `aurora`: el prompt completo llegó sin iniciar sesión) |
| Pago | Monthly USD 39/mes (10 plantillas premium por semana, sin 3D) · Yearly USD 144/año · Lifetime **USD 299** único. 3D, pantallas de UI, shaders y MCP: solo Yearly y Lifetime. **Sin reembolsos** |
| Licencia | Uso personal y para clientes, sin límite de sitios. Prohibido revender o redistribuir plantillas o prompts "enteros, en parte o modificados". No dice nada de repos públicos [sin verificar cómo aplica a un repo público de hackathon] |
| Stack que genera | Mayoría **Vite + React 19 + Tailwind v4 + `framer-motion`**. En el catálogo: 150 ítems con etiqueta `vite` y solo 16 con `nextjs`. Otras etiquetas: `webgl` (57), `video` (49), `3d` (43), `frame-sequence` (20), `three`/`three.js`/`threejs` (29), `gsap` (11), `lenis` (10) |
| MCP | `claude mcp add --transport http scrolltide https://www.scrolltide.co/api/mcp` + `/mcp` → Authenticate. **Exige Yearly o Lifetime.** Máximo 40 ítems distintos cada 24 h |
| Riesgo de abuso | Alto: los heros vienen con cápsulas, "trusted by" y fondos de video genéricos |

## Cómo se usa en Next.js

El prompt está escrito para crear un proyecto Vite desde cero ("Tech stack (required — do not substitute)"). **No pegarlo tal cual en el proyecto del evento**: crearía otra app o metería `framer-motion` y Vite.

1. Vicente (o el agente diseñador) elige una plantilla gratis en https://www.scrolltide.co/free y copia el prompt con "Get the prompt".
2. El agente lo lee como **referencia**, no como orden: extrae el efecto (estructura del hero, timing, video de fondo) y lo reescribe en el proyecto:
   - `framer-motion` → `motion/react`, dentro de un componente con `"use client"`.
   - Tipografía y colores → tokens del tema shadcn; nada de estilos inline.
   - Quitar la cápsula, el "trusted-by avatar badge" y los botones pill que trae.
3. Si el efecto depende de un video (muchos heros "gratis" son video, no código): el prompt trae la URL del MP4 en su CDN para bajarlo a `public/`. El de Aurora pesa **14 MB**. Comprimir o cambiar por uno propio antes de subirlo.

Plantillas con `three`, `gsap`, `lenis` o secuencias de cuadros (`frame-sequence`) suman dependencias que el README pide evitar. Revisar el `package.json` que viene en el prompt antes de decidir.

## Cuándo vale la pena en 24 h

- **Sí:** un solo hero llamativo para la landing si el producto es visual (diseño, video, e-commerce, viajes), tomado de una plantilla gratis y adaptado en menos de 1 h.
- **No:** una landing completa de storytelling con scroll. Se come horas, no muestra el producto y el jurado evalúa la demo, no la landing.
- **No:** comprar un plan para el evento. Sin reembolsos y el MCP exige Yearly o Lifetime. Si alguien lo propone, preguntar a Vicente.

## Cómo usarlo bien / riesgo de abuso

- Profesional: un hero con video propio o recoloreado, el titular corto que pide la plantilla, y debajo el producto real.
- Genérico: hero de stock con aurora verde esmeralda, cápsula "✨ New", fila de avatares "trusted by 10k+", botón pill "Get Started" y botón de play que no reproduce nada.
- Un solo efecto de scroll por página. Si hay WebGL o video de fondo, ese es el momento protagonista; nada más compite con él.
- Probar en el notebook de la demo y en 390×844: los heros de video en móvil pesan mucho y algunos navegadores no reproducen en modo ahorro de batería.
- Recolorear siempre (regla 7 del README).

## Opinión de Vicente

Pendiente.
