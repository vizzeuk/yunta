---
name: design-kit
description: Crear una identidad visual con carácter para el producto de la hackathon (dirección visual con referencias reales, paleta, tipografías, componentes) y llevarla a pantallas que se vean como un producto de una startup financiada, no como un panel genérico. La usa el agente designer.
---

# Kit visual

La meta no es "limpio y correcto": es que alguien abra el producto y piense "esto lo hizo un equipo de diseño serio". Limpio y correcto es el piso; lo genérico pierde.

## 1. Decidir (la dirección en BRIEF.md, los tokens en DECISIONS.md)
**Atajo con referencias reales:** si Vicente nombra un producto de referencia ("que se sienta como Linear"), o si el tono calza con uno conocido, busca su sistema en Refero Styles (`WebSearch site:styles.refero.design <marca>` → `WebFetch` de la página). Trae el DESIGN.md y un bloque `@theme` de Tailwind v4: úsalo como punto de partida y **recolorea con la paleta propia**, nunca lo copies tal cual. Para CTAs y footers, mira `knowledge/diseno/inspiracion.md`.

- **Nombre** corto y pronunciable en español e inglés.
- **Dirección visual**: 2-3 propuestas distintas con 2-3 referencias reales cada una, mostradas en `/brand` (skill `brand-kit`); Vicente vota.
- **Modo**: el que sirva a la dirección elegida (claro u oscuro), no por defecto.
- **Paleta con carácter**: neutros con temperatura (no gris plano), un color de marca protagonista y los secundarios que la dirección necesite; estados con su propio color. Puede incluir superficies de color, fotografía, ilustración o un objeto de marca. Define todo en `globals.css` como variables de shadcn.
- **Tipografía con personalidad**: una familia de títulos con carácter (display, serif editorial o grotesca con rasgos propios) a tamaños grandes, y una de texto legible. Evita los pares por defecto (Inter + Inter) salvo que la dirección lo pida. Mono para datos.
- **Escala**: títulos realmente grandes donde hay foco (40-72 px en la pantalla principal), contraste de tamaños marcado; la jerarquía se nota de lejos (en un proyector).
- **Fuentes vetadas:** Bricolage Grotesque (Vicente la considera la fuente más "hecha por IA"; los agentes la eligieron en dos simulacros seguidos). No la propongas ni como alternativa.
- **Los adjetivos describen la sensación, no quitan oficio.** 'Sobria', 'limpia' o 'confiable' significan sin ruido, no sin diseño: Mercury es sobria y tiene tipografía display, números de 56 px y un gráfico protagonista. Nunca los traduzcas en 'tabla primero' ni en prohibir sombras, color o efectos.

Cuando Vicente elija la dirección, escríbela en `.hack/BRIEF.md` (línea **Marca**: referencias, modo, paleta, tipografías) y guarda una captura de 1440×900 de la página pública de cada referencia en `.hack/shots/ref-<marca>.png` (Playwright). Son la vara con la que tú iteras y el juez compara.

## 2. Base técnica
```bash
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button input dialog tabs skeleton sonner
```
Agrega `table`, `card` o `badge` solo si la pantalla diseñada los necesita.
Íconos: `lucide-react`. Animación: `motion`.

Antes de elegir componentes, lee `knowledge/diseno/README.md`: qué librería usar para qué, combinaciones recomendadas y compatibilidad. Usa las que la dirección visual necesite, coherentes entre sí. shadcn es la base técnica, **no el look**: un producto que se ve como shadcn por defecto se ve genérico; personaliza radios, sombras, tipografía y densidad.

## 3. Profesional, no genérico
Degradados, glow, beams, orbes y shaders **sí se usan**, como en los buenos SaaS (Linear, Vercel, Stripe, Raycast): con intención, con la paleta de la marca y como momento protagonista (uno o dos por pantalla), no en cada tarjeta. Las librerías de `knowledge/diseno/` son para usarlas con ambición.
- Lo que delata un diseño genérico de IA: degradado morado a rosado por defecto, destellos ✨, robots, etiquetas "AI-powered" y efectos repetidos en todo sin jerarquía.
- **Sin pills ni eyebrows**: nada de cápsulas ovaladas sobre los títulos ("✨ Nuevo · Presentamos X", "Powered by AI", "v2.0 ya disponible →"). El título se sostiene solo. Tampoco badges decorativos que no informan un estado real.
- **Eyebrows de texto** (la etiqueta pequeña en mayúsculas sobre un título, aunque no sea cápsula): **nunca** sobre el título principal (hero). Como máximo en 1 o 2 secciones de toda la página, solo si agregan información que el título no dice (nunca repetir el nombre de la marca). Ante la duda, sin eyebrow.
- Profundidad con intención: capas, sombras y superficies que separan lo importante, no todo encerrado en tarjetas con borde. Espaciado generoso y consistente (escala de 4).
- Un **objeto focal** por pantalla (el resultado del agente, el monto, la decisión): grande, en el centro de la composición, con la acción principal a su lado.
- Jerarquía clara: un título, una acción principal por pantalla.
- Datos reales en pantalla (nombres de organismos, montos, fechas reales).
- Estados cuidados: carga (skeleton + texto de qué está haciendo el agente, paso a paso), vacío y error con acción para salir.

## 4. Patrones que lucen en una demo de agentes
- **Traza visible del agente**: lista de pasos ("Consultando Mercado Público… 34 licitaciones encontradas") que se completa en vivo. Le muestra al jurado que el agente trabaja de verdad.
- **Fuentes citadas**: cada dato con su origen y enlace.
- **Antes / después**: el trámite manual (minutos, pasos) contra el del agente.
- **Confirmación humana** antes de acciones irreversibles (también suma en seguridad).

## 5. Revisar
Capturas en 1440×900 y 390×844. Mirarlas y corregir: alineación, contraste (texto suave ≥ 4.5:1 sobre el fondo), cortes de texto y consistencia de radios. Después, ponlas al lado de la captura de la referencia elegida (`.hack/shots/ref-*.png`): si la tuya se ve más plana, más gris o más "admin", no está lista. Corrige y repite hasta que resista la comparación.
