# Scroll Shaders

Tienda de fondos animados con shaders WebGL en loop, más componentes con shader e imágenes fijas en 6K. Cada shader viene como componente React (`.tsx`) de un solo archivo, como HTML + JS o como MP4. **Todo el código es de pago**: gratis solo se puede mirar.

Verificado el 30-nov-2026 con scrollshaders.com (portada, `/faq`, `/license`, página de `grain-bloom`). No tiene relación declarada con Scrolltide.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio | https://scrollshaders.com |
| Qué es | Fondos con shader listos para copiar (componente o MP4). No es npm ni registro shadcn |
| Tamaño | **117 shaders en 11 estilos** (cifra confirmada en la portada). La sección de precios dice "164 shaders y componentes" porque suma los componentes. Además, 77 imágenes fijas en 15 colecciones |
| Estilos | Mesh Gradients (11), Grain Gradients (16), Dither (5), Liquid Metal (5), Light & Rays (15), Fluted Glass (5), Halftone (10), Waves & Lines (15), 3D & Depth (15), Retro & ASCII (5), Patterns & Grids (15) |
| Gratis | Solo mirar: vistas previas, demos en vivo y filtros de color. **Sin descargas gratis** (FAQ: "Is anything free?") |
| Pago | Monthly USD 29/mes (10 ítems nuevos por semana, sin exportar desde el personalizador) · Yearly USD 129/año · Lifetime **USD 239** único. Sin reembolsos. Exige cuenta |
| Licencia | Uso comercial y para clientes. Prohibido redistribuir el shader como recurso ("library, template pack, asset bundle") o subirlo a otras librerías. Un sitio que lo usa se puede vender aunque el código se vea en el navegador. Repos públicos: no los menciona; recomiendan escribir a support@scrollshaders.com [sin verificar] |
| Dependencias | **Ninguna**: un fragment shader WebGL2 por archivo. La versión React solo necesita React; la HTML, nada. Sin `three`, `ogl` ni `gsap` |
| Rendimiento | Se pausa fuera de pantalla, limita la densidad de píxeles (`maxDpr`) y muestra un cuadro fijo con `prefers-reduced-motion`. Según el sitio, cuesta lo mismo que un video en loop pero sin la descarga |
| `"use client"` / Next 16 | No documentado [sin verificar]. Asumir que hay que envolverlo en un componente cliente y cargarlo con `next/dynamic` y `ssr: false` |
| Riesgo de abuso | Medio: bien recoloreado se ve caro; con los colores de la demo se ve plantilla |

## Alternativa gratis: Paper Shaders

Los estilos de Scroll Shaders (mesh gradient, grain gradient, dither, liquid metal, fluted glass, halftone, god rays, waves) existen gratis en **Paper Shaders**: https://shaders.paper.design · npm `@paper-design/shaders-react` (0.0.82, **Apache-2.0**, peer `react ^18 || ^19`, ya trae `"use client"`). Cult UI (`prompt-composer`, `hero-liquid-metal`, `hero-dithering`) y libraries.dev (`metal-fx`) ya lo usan por debajo.

```bash
pnpm add @paper-design/shaders-react
```

Componentes en el paquete: `MeshGradient`, `GrainGradient`, `Dithering`, `LiquidMetal`, `FlutedGlass`, `HalftoneDots`, `HalftoneCmyk`, `GodRays`, `Waves`, `Warp`, `Swirl`, `Voronoi`, `SmokeRing`, `PulsingBorder`, `Metaballs`, `StaticMeshGradient` y otros. Props exactas: ver https://shaders.paper.design [sin verificar por componente].

**Orden para el agente:** primero Paper Shaders (gratis, npm). Scroll Shaders solo si Vicente ya tiene plan o aprueba comprarlo para un fondo específico que vio en el sitio.

## Cómo se usa en Next.js (con plan)

1. En la página del shader: ajustar colores y velocidad con el personalizador (exportar desde el personalizador exige Yearly o Lifetime) y copiar la versión React.
2. Guardar en `components/hero-shader.tsx`, agregar `"use client"` arriba si no lo trae.
3. Importar con `next/dynamic` y `ssr: false` desde otro componente cliente y ponerlo `absolute inset-0 -z-10` detrás del hero.
4. Contenido encima con contraste suficiente: overlay sutil con `--background` si el shader es claro.

## Cuándo vale la pena en 24 h

- **Sí:** un fondo de hero o de la pantalla de inicio de la demo. Es el uso ideal: 15 minutos, cero dependencias, impacto alto.
- **Sí:** detrás del momento "el agente está trabajando" (un `grain-gradient` lento con la paleta), si no hay otro efecto protagonista.
- **No:** varios shaders en la misma pantalla, ni detrás de tablas, formularios o texto largo.

## Cómo usarlo bien / riesgo de abuso

- Profesional: un `mesh-gradient` o `grain-gradient` lento con 2-3 colores de la marca, poca saturación, detrás del titular. El shader acompaña; el dato o el producto manda.
- Genérico: aurora morado-rosado de la demo, liquid metal en cada botón, halftone y dither juntos.
- **Notebook de la demo:** un shader a pantalla completa en un notebook con GPU integrada y proyector 4K puede bajar los FPS de toda la página. Fijar `maxDpr` en 1-1.5 y probarlo en el equipo real antes del pitch.
- **Móvil:** probar en 390×844. Si se calienta o tironea, usar el MP4 o la imagen fija como respaldo.
- Un solo canvas WebGL por pantalla (regla 9 del README) y alternativa fija con movimiento reducido (regla 8).

## Opinión de Vicente

Pendiente.
