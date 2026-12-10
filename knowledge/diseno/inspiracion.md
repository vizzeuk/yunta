# Inspiración: galerías y estilos de referencia

Sitios para **mirar y decidir**, no para instalar. No traen código de componentes. Sirven para elegir un patrón (un footer, una sección de CTA, la dirección visual completa) antes de construirlo con shadcn y las librerías del catálogo.

Verificado el 30-nov-2026. Cada sitio se probó con `curl` y WebFetch (resultado abajo).

## Resumen

| Sitio | Qué es | Precio | Código | Fetch automático | Utilidad para el agente |
|---|---|---|---|---|---|
| footer.design | Galería de footers | Gratis, sin cuenta | No | Sí (200) | Media: elegir patrón de footer |
| cta.gallery | Galería de CTAs | Gratis, sin cuenta | No | Sí (200) | Media: elegir patrón de CTA |
| styles.refero.design | Sistemas de diseño de productos reales en formato para IA | Gratis, sin cuenta (el MCP de Refero es de pago) | Tokens: Tailwind v4 `@theme`, variables CSS, DESIGN.md | **Sí, con el DESIGN.md completo en el HTML** | **Alta**: dirección visual y tokens listos |

## footer.design

https://www.footer.design · "The only footer gallery on earth".

- **Qué hay:** unos 790 footers (66 páginas de 12; total exacto no publicado). Cada ficha (`/sites/<slug>`, por ejemplo `/sites/baseten`) trae captura desktop y móvil (`.avif`), estilos, tipo de producto, fecha y el enlace al sitio real.
- **Filtros por estilo:** `/styles/<estilo>`: Typographic, Small Type, Illustrative, Grid, Flat, Animated, Cards, Bright, Dark, Large Type, Bold. También tipos como AI o Development en cada ficha.
- **Qué buscar:** cómo cierran productos parecidos al nuestro. Para una demo de hackathon conviene un footer chico: logo, 1-2 enlaces útiles (repo, equipo, contacto) y el nombre del evento. Los footers "Large Type" (wordmark gigante) lucen bien en una landing de una página, sin costo de rendimiento.
- **Límites:** solo capturas y enlace; nada de código. Algunas fichas son "Sponsored". Las capturas son `.avif`: el agente puede no poder verlas como imagen [sin verificar]; mejor abrir el sitio real.

## cta.gallery

https://www.cta.gallery · De Salim Lunat (fundador de Webestica, que patrocina el sitio).

- **Qué hay:** CTAs de sitios reales por tipo: `/categories/<tipo>` con Button, Call-to-Buy, Download, Form, Modal / Pop-up, Navigation, Newsletter, Pricing / Subscription. Cada ficha (`/cta/<slug>`, por ejemplo `/cta/augustus`) trae industria, modo claro u oscuro, enlace al sitio real y CTAs relacionados. Total no publicado (la categoría Newsletter tiene unos 88).
- **Qué buscar:** la sección final de la landing ("prueba la demo", "únete a la lista") y el botón principal. Cómo combinan titular corto + un botón + un dato de respaldo.
- **Límites:** solo capturas y enlace. Las URLs de las capturas no aparecen en el texto que devuelve WebFetch: abrir el sitio real. Los enlaces "Use for free" de la portada son anuncios de plantillas de Webestica, no parte de la galería.
- **Ojo con las reglas:** muchos CTAs de la galería usan cápsulas sobre el título y botones con brillo. Tomar la estructura, no la decoración (regla 4 del README: sin pills ni eyebrows).

## styles.refero.design (Refero Styles)

https://styles.refero.design · Parte de Refero (refero.design).

- **Qué hay:** sistemas de diseño de productos reales (Linear, Vercel, Stripe, Raycast, OpenAI, ElevenLabs, Airbnb, Nike y otros). El sitio dice "2,000+"; el sitemap lista 1.341 estilos. Cada ficha (`/style/<uuid>`) trae paleta con hex y rol de cada color, tipografía y escala, espaciado, radios, sombras, componentes descritos, qué hacer y qué no, "Agent Prompt Guide" y marcas parecidas.
- **Exportación:** pestañas **DESIGN.md**, **Tailwind v4** (bloque `@theme` con `--color-*`), **CSS Variables** y **Design Tokens**, con botón "Copy.md". Gratis y sin cuenta.
- **Lo mejor para agentes:** el DESIGN.md completo y el bloque `@theme` vienen en el HTML del servidor. `curl` o WebFetch de la ficha los devuelve enteros (probado con la ficha de Linear).
- **Cómo encontrar una ficha:** el sitio no tiene búsqueda por URL (`?q=` no filtra). Usar WebSearch con `site:styles.refero.design <marca>` (probado: "Stripe" devolvió la ficha de Stripe y la de Stripe Press), la página `/ai-agents/design-md-examples`, o que Vicente pase el enlace.
- **MCP de Refero:** `claude mcp add --transport http refero https://api.refero.design/mcp --header "Authorization: Bearer <token>"` (o OAuth). **Exige plan pago** (Pro, Team o Lifetime). Precios no publicados en las docs [sin verificar]; Pro tiene 40 % de descuento para estudiantes. No usarlo sin preguntar a Vicente. Para el evento basta la web gratis.
- **Límites:** son interpretaciones de Refero ("roles and recommendations are interpreted", los ejemplos HTML son reconstrucciones). Los valores pueden no coincidir al píxel con el producto real.

### Cómo usar un estilo de Refero sin copiar una marca

1. Elegir 1-2 referencias del mismo tipo de producto (consola de devtools → Linear, Vercel; producto de voz → ElevenLabs).
2. Tomar la **estructura**: escala tipográfica, ritmo de espaciado, radios, densidad, cómo usan el acento, reglas de "no hacer".
3. **No** copiar la paleta ni el nombre de los tokens de la marca. Los tokens del tema shadcn (`--background`, `--primary`, `--radius`) se llenan con la paleta del producto (regla 7 del README).
4. El "Agent Prompt Guide" de la ficha puede incluir pills o badges decorativos; quitarlos (regla 4).

## Cómo debe usar esto el agente diseñador

1. **Dirección visual (al inicio):** buscar 1-2 fichas en Refero Styles con WebSearch `site:styles.refero.design`, hacer WebFetch de la ficha y sacar escala, espaciado, radios y reglas. Proponer los tokens del tema con la paleta propia.
2. **Secciones puntuales (footer, CTA final):** WebFetch de la categoría en footer.design o cta.gallery, elegir 2-3 fichas, abrir el sitio real de la mejor y describir el patrón en una línea antes de construirlo con shadcn.
3. **Si Vicente navega:** él pasa el enlace de la ficha y el agente la usa como referencia directa.
4. Máximo 10 minutos de búsqueda por sección. En 24 h, la inspiración se elige una vez y no se vuelve a abrir.

## Cómo usarlo bien / riesgo de abuso

- Profesional: una referencia clara por sección, adaptada a la paleta y al contenido real del producto.
- Genérico: mezclar cinco referencias en una página, clonar el look de Linear con su paleta, o copiar un CTA con cápsula "✨ Join the waitlist".
- Estas galerías no cuentan como librería: no suman al máximo de 2-3 librerías.

## Opinión de Vicente

Pendiente.
