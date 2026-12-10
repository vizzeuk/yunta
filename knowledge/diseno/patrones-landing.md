# Patrones de landing: verse como un SaaS consolidado, no como una página hecha por IA

Observado el **1-dic-2026** con capturas de página completa en 1440×900 (Playwright, con scroll para cargar el contenido diferido) de notion.com, duolingo.com, sanity.io, vercel.com, buk.cl, linear.app, stripe.com, raycast.com y fintoc.com. Los tamaños de letra, pesos y tracking salen del `getComputedStyle` de cada título. Las capturas están en `.context/landings/` (fuera del repo, tienen copyright): no se copian a `knowledge/` ni al proyecto.

Cómo usar este archivo:
- **Antes de diseñar** la landing o la pantalla principal: lee la sección 4 (receta de 24 h) y elige 2 o 3 patrones de la sección 2.
- **Antes de entregar o pulir**: toma la captura en 1440×900 y en 390×844 y pásale la lista de la sección 1, señal por señal. También sirve para el `judge`.

Esta guía complementa las reglas de `README.md` y de la skill `design-kit`: los efectos y degradados se usan con intención, sin pills sobre los títulos, sin eyebrow en el hero y como máximo 1 o 2 eyebrows en toda la página.

---

## 0. El caso Casera (simulacro 4)

Capturas: `simulacro-4/.hack/shots/final-landing-1440x900.png` y `judge-final-landing-full-1440.png`. La landing era correcta, pero se notaba hecha por IA por estas razones, en orden de peso:

1. **El hero no muestra el producto.** A la derecha hay una "boleta" inventada, inclinada unos 2°, con un trozo de cinta adhesiva verde encima, "Palta Hass $3.490 /kg" en rojo y un sello "-$1.500 el kilo". Es una ilustración del resultado, no el resultado. La pantalla del agente (`final-agente-1440x900.png`) sí era buena: traza paso a paso ("Reviso cuánto queda a las 11:30"), chips de stock por feria y la recomendación con "Descarté Zapadores · $2.990 · quedan ~2 kg". Nada de eso aparece en la landing.
2. **Eyebrow en mono y mayúsculas sobre el título**: "CASERA · QUÉ HAY HOY EN TU FERIA". Además repite el nombre de la marca, que ya está en el nav.
3. **"Cómo funciona" con tres tarjetas iguales numeradas 1, 2 y 3** (círculo verde con el número, título y una línea gris). La tercera queda medio vacía. Explica con palabras lo que la pantalla del agente ya muestra con hechos.
4. **Manchas de degradado difusas** verdes y rosadas con grano en las esquinas del hero: no tienen forma ni dirección y no se relacionan con nada.
5. **Grillas uniformes**: 3 tarjetas iguales y después 4 tarjetas iguales ("Abiertas este domingo"), todas del mismo ancho, radio y borde, en el mismo contenedor de unos 1100 px.
6. **"Datos de ejemplo."** escrito bajo la grilla de precios. Es honesto, pero le dice al jurado que lo que ve no es real.
7. **CTA final genérico**: una banda verde oscura, un título centrado en 3 líneas y dos botones (blanco + borde). No muestra nada nuevo.
8. **Microtexto en mono usado como adorno** en todas partes ("HOY, DOMINGO · 11:30", "Casera · Santiago, Chile") sin un sistema que lo justifique.
9. **La página entera mide unos 2.200 px**, con 4 bloques en el orden típico de plantilla: hero, cómo funciona, tarjetas, CTA y footer. No hay prueba ni producto en acción.

Lo que sí estaba bien y hay que conservar: un título específico y con voz ("¿A cuánto está la palta hoy?"), precios y ferias reales de Santiago, un solo color de acento y un CTA principal claro.

---

## 1. Señales de diseño hecho por IA (checklist)

Cómo aplicarla: revisa la captura señal por señal. **En el hero (los primeros 900 px) no puede quedar ninguna. En el resto de la página, como máximo 2**, y ninguna de las marcadas con ★, porque son las que un jurado nota en tres segundos.

### Hero y primer pantallazo

| # | Señal (cómo se ve en la captura) | Por qué se ve hecho por IA | Qué hacer en su lugar |
|---|---|---|---|
| H1 ★ | **El primer pantallazo no muestra el producto real**: título + una ilustración, una tarjeta decorativa inventada, un mockup con barras grises o solo un fondo. | Notion, Linear y Buk muestran la interfaz real dentro del primer viewport (desde unos 530-570 px); Vercel, Stripe, Raycast y Sanity, en el segundo; Duolingo mete piezas de su app en la ilustración. Ninguna usa una ilustración inventada del resultado. Una plantilla no conoce tu producto, por eso no lo muestra. | Pon la pantalla real del momento clave, grande (1100-1290 px de ancho), con datos reales. Ver los patrones "Producto bajo el título" (Linear) y "Producto que se escribe solo" (Notion). |
| H2 ★ | **Eyebrow** en mayúsculas o en mono sobre el título del hero ("CASERA · QUÉ HAY HOY…", "AI-POWERED PLATFORM"). | Es el relleno más típico de las plantillas generadas. Buk y Fintoc lo usan, pero como `h1` para SEO, algo que en una demo de 24 h no hace falta. | Sin eyebrow. Si hace falta contexto, una línea de dato real como hace Stripe ("Global GDP running on Stripe: 1.75906566%", con el número en movimiento) o una lista lateral como Vercel. |
| H3 ★ | **Pill o cápsula** sobre el título ("✨ Nuevo · Presentamos X"). | Viene en todas las plantillas de hero. | Quitarla (regla 4 del README). |
| H4 | **Título centrado + subtítulo + dos botones (primario + borde) y nada más hasta el fold.** | El centrado no es el problema: Notion, Buk y Raycast centran. El problema es centrar sin nada debajo: Notion y Buk ponen el producto a ~530-570 px del borde superior, dentro del mismo viewport. | Opción A: título alineado a la izquierda y producto debajo (Linear, Vercel). Opción B: título centrado y producto en el mismo viewport, ocupando los ~370 px de abajo (Notion, Buk). |
| H5 ★ | **Manchas de degradado difusas** en las esquinas, con o sin grano; morado a rosado por defecto. | Son el fondo por defecto de los generadores: sin forma, sin dirección y sin relación con la marca. | Un solo objeto de marca con forma: la cinta de Stripe que sale por la esquina superior derecha, los haces diagonales rojos de Raycast, la esfera azul con anillos finos de Fintoc o el fondo pintado detrás de la ventana del producto en Notion. |
| H6 | **Título genérico**: "Revoluciona tu flujo de trabajo", "El futuro de X", "Potenciado por IA", "Todo lo que necesitas en un solo lugar". | Sirve para cualquier producto, así que no dice nada del tuyo. | Una frase que solo tu producto puede decir: "Tú decides. Buk lo ejecuta.", "The product development system for teams and agents" (Linear), "¿A cuánto está la palta hoy?" (Casera). |
| H7 | **Títulos en 700-800 (negrita pesada) en todos los niveles.** | Las referencias usan pesos de 300 a 510 en tamaños grandes: Stripe 300, Vercel 400, Sanity 400, Notion 500, Linear 510. La negrita pesada en todo es el valor por defecto de las plantillas. | Títulos de 48-80 px en peso 400-500 con tracking negativo (-2 % a -6 %). Ver la tabla de la sección 2.10. |

### Estructura y ritmo

| # | Señal | Por qué se ve hecho por IA | Qué hacer en su lugar |
|---|---|---|---|
| E1 ★ | **"Cómo funciona" en 3 tarjetas numeradas 1-2-3** (círculo con número + título + una línea). | Ninguna de las 9 referencias lo usa. Explica el producto en vez de mostrarlo. | Un recorrido con la interfaz real: scroll con panel fijo (Sanity), la traza del agente dentro de la captura (Linear, Raycast) o un diagrama de fuentes → agente → resultado (Stripe). Ver la sección 3. |
| E2 ★ | **Grilla de 3 o 4 features con un ícono en un círculo o cuadrado de color + título + 2 líneas**, cada una en una tarjeta con borde y sombra. | Es el bloque más repetido de las plantillas. Los íconos de `lucide` son intercambiables y no aportan información. | Cuando las referencias usan 3 columnas (Notion, Linear, Stripe, Sanity), van **sin tarjeta y sin ícono de color**: son pies de foto bajo una imagen grande del producto, separados por líneas verticales de 1 px (Linear: "FIG 0.1 / 0.2 / 0.3"). |
| E3 | **Todas las tarjetas del mismo tamaño** (3 iguales, 4 iguales, 6 iguales). | Una grilla uniforme no tiene jerarquía: nada es más importante que lo demás. | Tamaños desiguales que siguen la importancia: el bento de Stripe (fila de 2/3 + 1/3, luego 1/3 ×3, luego ancho completo) o los testimonios de Linear (2:1, uno pastel y otro amarillo neón). |
| E4 | **Todas las secciones con el mismo ritmo**: H2 a la izquierda + grilla de tarjetas, repetido. | Se nota que salió de un mismo componente repetido. | Linear repite la **cabecera** de cada capítulo (título a la izquierda y descripción a la derecha), pero la **composición** cambia en cada uno: hilo de Slack sobre un kanban, un roadmap con un gráfico, el panel del agente. |
| E5 | **Todo dentro del mismo contenedor de ~1100 px**; nada llega al borde. | Se ve "contenido" y plano. | Romper el contenedor 1 o 2 veces: el video del producto de Notion mide 1290 px, la cinta de Stripe sale del lienzo, las líneas de grilla de Sanity cruzan todo el ancho y la ola verde de Duolingo se convierte en el footer. |
| E6 | **Página de plantilla**: hero → cómo funciona → features → CTA → footer, sin prueba. | Es la estructura por defecto. La longitud no es el problema (Notion mide 4.800 px); el problema es que ninguna sección prueba nada. | Cada sección tiene que mostrar algo: el producto, un dato real o un resultado. Ver la receta de la sección 4. |
| E7 | **CTA final en una banda de color plano**: título centrado en 3 líneas + dos botones, igual a los del hero. | Repite el hero sin agregar nada. | Un título de 72-80 px a todo el ancho sin banda (Notion, Linear), un CTA que copia un comando o un prompt (Vercel: "Onboard your agent" con ícono de copiar) o el input del producto como CTA (Buk: "Cuéntanos tu problema"). |
| E8 | **La misma animación de entrada en cada sección** (todo aparece desde abajo con el mismo delay). | Es el `fade-up` por defecto aplicado a todo. | El movimiento va **en el producto**: el texto que se escribe solo en Notion, la traza que se completa en Raycast, el número que sube en Stripe. El resto puede quedar quieto. |

### Contenido y copy

| # | Señal | Por qué se ve hecho por IA | Qué hacer en su lugar |
|---|---|---|---|
| C1 ★ | **Copy de relleno**: "Revoluciona", "Sin esfuerzo", "Potencia tu productividad", "Descubre", "Lleva tu X al siguiente nivel". | Son las frases más probables. | Verbos concretos + objeto concreto + número: "Six markets go live in 6 days. Germany is blocked." (Sanity), "36X más rápido revisando CVs, de 6 horas a 10 minutos" (Buk). |
| C2 ★ | **Números redondos sin fuente**: "10x más rápido", "99 % de precisión", "+10K usuarios". | Nadie los midió y el jurado lo sabe. | Un número medido en la demo, con su método: "Stripe: $1.9T in payments volume processed in 2025"; Buk: "+1.5M liquidaciones procesadas al mes". En una hackathon: "12 s contra 40 min (3 pruebas, 28-nov)". |
| C3 | **Datos de ejemplo visibles**: "Datos de ejemplo", "John Doe", "Acme Inc.", Lorem ipsum, "usuario@email.com". | Grita prototipo. | Datos reales con fuente y fecha. Si de verdad son simulados, que sean verosímiles y locales (RUT, comunas, montos en CLP) y avísalo en una sola nota al pie, no junto al dato principal. |
| C4 | **Microtexto en mono como adorno**, repartido sin regla ("HOY, DOMINGO · 11:30", "v1.0 · 2026"). | Imita el estilo "técnico" sin tener un sistema detrás. | O nada, o un sistema coherente como el de Sanity: el mono se usa solo en el nav, las pestañas, las etiquetas de celdas y los comandos (`npm create sanity@latest`), siempre igual. |
| C5 | **Emojis como viñetas** (✅ 🚀 ✨ 💡) o ✨ junto a todo lo que es IA. | Es la marca de agua del texto generado. | Viñetas tipográficas simples o ninguna. Buk usa ✦ solo dentro de su producto (Buk AI), no como adorno del marketing. |
| C6 | **Íconos como decoración**: uno por tarjeta, por título, por bullet. | No informan nada. | Íconos solo donde funcionan como interfaz (botones, estados) o como logos reales de integraciones (Notion: Gmail, Jira y Box alrededor de su base de datos). |

### Prueba social y extras

| # | Señal | Por qué se ve hecho por IA | Qué hacer en su lugar |
|---|---|---|---|
| P1 ★ | **"Trusted by" con logos inventados o genéricos** (Acme, Globex, logos grises de stock). | En una hackathon nadie tiene clientes; inventarlos resta credibilidad. | Logos de las **fuentes de datos o APIs** que usa el agente ("Datos de Mercado Público, SII, CMF"), en celdas con borde como Fintoc y Buk. Si hay un piloto real, logo + métrica en la misma celda (Sanity: "PUMA · 50k reusable content pieces"). |
| P2 ★ | **Testimonios inventados**: avatar circular, 5 estrellas, "Sarah J., CEO". | Es lo primero que un jurado descarta. | Omitirlos. Si hay una persona real entrevistada: nombre, rol y cita específica sobre una función concreta (Raycast: "Favorite Feature: AI Chat"). |
| P3 | **Precios en 3 planes con el del medio destacado** ("Most popular"). | Ninguna de las 9 referencias pone precios en la home. En una demo de 24 h es relleno. | Omitir. Si el modelo de negocio importa para el pitch, una línea: "Gratis para vecinos; los municipios pagan por comuna". |
| P4 | **Banda de 4 estadísticas redondas** (10K+ usuarios · 99.9 % uptime · 24/7 · 50+ países). | Copia la forma de Stripe sin tener sus datos. | Un solo número honesto, grande y con contexto (sección 4, paso 5). |
| P5 | **Bento sin contenido**: cajas con un ícono, un título y un degradado vacío. | Tiene la forma de Stripe pero nada dentro. | Cada celda contiene una mini interfaz con un estado real (Stripe: medidor "1,500,000,000 tokens"; Buk: liquidación "Haberes imponibles / Descuentos legales"). Si no tienes el contenido, no hagas el bento. |
| P6 | **Mockup falso**: un marco de navegador con barras grises, o tarjetas inclinadas con sombra larga o cinta adhesiva. | Simula producto sin mostrarlo. | La captura real o, mejor, el componente real renderizado con datos de un caso grabado. |
| P7 | **Glow, sombra o efecto hover en todas las tarjetas.** | Sin jerarquía, nada destaca. | 1 o 2 efectos protagonistas por pantalla (regla 2 del README). El resto, bordes de 1 px y sin sombra. |

---

## 2. Cómo lo hacen los grandes

Cada ficha tiene la estructura (de arriba hacia abajo), lo que la distingue y los patrones que vale la pena copiar, descritos con el detalle necesario para implementarlos con Next + Tailwind + `motion`.

### 2.1 Notion (notion.com): el producto en uso como hero

**Estructura (4.820 px):** nav con el logo centrado → hero centrado (H1 80 px, "Die Grotesk" 500; subtítulo de 1 línea; botón negro "Get Notion free" + botón gris claro "Request a demo") → **video del producto de 1290 px de ancho** con radio de ~16 px: fondo pintado verde y rojo, la ventana de Notion encima y un dock de macOS abajo con Finder, Safari, Notion, ChatGPT y Granola → "Notion knows what your agents don't." (54 px, centrado) con una tarjeta de base de datos "Acme HQ" al centro y logos reales (Gmail, Jira, Box) flotando alrededor → 3 columnas de texto sin íconos ni tarjetas → "All your context, in one place." (alineado a la izquierda) + 3 columnas + una animación de integraciones (Slack "19,543 messages", Jira "543 issues", Zendesk "Connecting…") conectadas con líneas punteadas a un panel "Company OS" que se va llenando → "The smartest teams already work this way." + carrusel de casos → CTA de 80 px "Join the new way of working." con los mismos 2 botones → footer de 4 columnas con una cita de McLuhan.

**Qué la distingue:** la página es corta pero cada bloque es producto en movimiento. El texto ocupa poco; la imagen, mucho.

**Patrones para copiar:**
1. **Producto que se escribe solo.** Contenedor de `max-w-[1290px]`, `aspect-[16/10]` y `rounded-2xl` con un fondo de marca (shader o imagen). Dentro, la ventana real del producto centrada al 85 % del ancho, con una barra de título falsa de 3 puntos. El contenido se escribe carácter por carácter (unos 30 ms por carácter, con cursor `|` parpadeante) y después aparecen los resultados. Botón de pausa abajo a la derecha (accesibilidad). En la hackathon: tu input real escribiéndose ("¿Dónde encuentro paltas baratas hoy?") y la respuesta real del agente apareciendo.
2. **Integraciones que se conectan.** Columna izquierda con 4-5 filas (logo + nombre + contador real: "Mercado Público · 34 licitaciones"); líneas SVG punteadas que convergen en el logo del producto; a la derecha, un panel cuyos skeletons se reemplazan por datos uno a uno. Explica "cómo funciona" sin numerar pasos.
3. **Pies de foto en 3 columnas.** Bajo un visual grande: 3 columnas de `max-w-[400px]`, título de 16 px en peso 500 y 2 líneas de 15 px en gris. Sin íconos, sin borde y sin fondo.

### 2.2 Duolingo (duolingo.com): un sistema de ilustración con voz propia

**Estructura (7.832 px):** hero dividido: a la izquierda, una ilustración (~45 %) con personajes y el búho Duo; a la derecha, un título de **solo 32 px** en 700 ("¡La forma más divertida de aprender idiomas, ajedrez y más!") y dos botones apilados de ancho completo ("EMPIEZA AHORA" verde y "YA TENGO UNA CUENTA" con borde) → franja de cursos con banderas y flechas, con bordes arriba y abajo → **4 filas en zigzag**: título en minúscula, verde, de 48 px ("divertido, efectivo y gratis", "respaldado por la ciencia") + párrafo gris con un enlace a los estudios; la ilustración cambia de lado en cada fila y siempre incluye piezas de la app (barra de progreso, tarjetas de ejercicio) → "aprende cuando quieras y donde quieras" (64 px, azul marino) con badges de las tiendas y teléfonos y fichas 3D flotando → banda azul marino de Super Duolingo con logotipo en degradado → zigzag del English Test → CTA final con el búho dentro de un frasco-teléfono lleno de monedas, que sale de una **ola verde que se convierte en el footer**.

**Qué la distingue:** la voz (minúsculas, lúdica) y un sistema de ilustración consistente (mismo trazo, misma paleta, mismos personajes). El "cómo funciona" son escenas, no pasos.

**Patrones para copiar:**
1. **Botón 3D presionable.** `border-b-4` en un tono 15-20 % más oscuro que el fondo y `rounded-xl`; en `:active`: `translate-y-[2px]` y `border-b-2`. Le da personalidad al producto sin agregar ningún efecto.
2. **Zigzag con el producto dentro de la escena.** Filas de 2 columnas (texto en 45 %, visual en 55 %) que alternan de lado, con 120-160 px de separación vertical. El visual siempre contiene una pieza real de la interfaz. Úsalo solo si tienes un visual propio para cada fila; si no, es un zigzag vacío.
3. **CTA que se funde con el footer.** El último bloque termina en una curva SVG del color de marca, que pasa a ser el fondo del footer; el objeto protagonista (mascota o producto) queda montado sobre el borde.

> En 24 h no hay tiempo para un sistema de ilustración. Lo que sí se puede copiar es la voz consistente y el botón 3D. No generes ilustraciones con IA para imitarlo.

### 2.3 Sanity (sanity.io): la grilla como identidad y los agentes con aprobación humana

**Estructura (13.004 px):** **líneas de grilla punteadas de 1 px visibles** en todo el ancho, que enmarcan cada bloque → hero centrado (~64 px, Waldenburg 400, tracking -3.5 %) → dos CTA **rectangulares** de 50 px de alto (naranjo "Start building" y negro "Watch demo") con esquinas en dither → `npm create sanity@latest` con botón de copiar + campo "ASK AGENT" → fila de 6 logos (Replit, Anthropic, Riot Games, MoMA…) → **fila de logo + métrica** ("PUMA 50k reusable content pieces", "braze 98% faster translation cycles", "COMPLEX 80h editorial time saved per month") → "The AI Content Operating System" + 3 celdas con animaciones de píxeles → capítulos: pestaña en mono ("CONTEXT FOR AGENTS") + título de 48 px con un fondo de semitono punteado + párrafo en una celda + CTA en otra celda → banda gris a todo el ancho con **la interfaz real**: panel "Agent conversations 876 +8%" y un "Support agent" que responde con código → testimonio con foto real y cita en itálica de 32 px → "A CMS your agents can run": el Content Agent propone traducciones y el documento muestra "Review required" con los botones "Discard" y **"Approve translation"** → "Campaign orchestrator: Six markets go live in 6 days. **Germany is blocked.**" (tabla por país con READY, TRACKING y BLOCKED) → **scroll con panel fijo** (pestañas verticales a la izquierda, texto al centro y visual fijo a la derecha) → caso a todo el ancho en blanco y negro con métricas encima ("300% faster release cycles") → certificaciones → footer en mono.

**Qué la distingue:** un sistema de detalles técnicos (grilla visible, mono, dither) aplicado con disciplina. Muestra los agentes **con el humano aprobando**.

**Patrones para copiar:**
1. **Aprobación humana dentro de la captura del producto.** La propuesta del agente (lista de cambios con estado), una tarjeta "Revisión requerida" con el motivo y dos botones: "Descartar" (secundario) y "Aprobar" (primario). Para un producto con agentes es lo que más confianza genera, y además suma puntos en seguridad.
2. **Celda de logo + métrica.** Grilla de celdas con borde de 1 px; cada celda tiene logo (o fuente) + número de 32 px dentro de un rectángulo con trama punteada + etiqueta en mono de 12 px y 3 líneas. En una hackathon: "Mercado Público · 34 · licitaciones leídas hoy".
3. **Recorrido con panel fijo.** Ver la sección 3, fila 1.

### 2.4 Vercel (vercel.com): cada función demostrada por un cliente

**Estructura (5.930 px):** hero en **3 columnas**: a la izquierda, el título (64 px, Geist 400, tracking **-6 %**) y dos botones (negro "Deploy now" y blanco "Talk to sales"); al centro, el triángulo negro de la marca con luz y sombra suaves, como un objeto; a la derecha, una lista de 3 líneas ("For coding agents / To ship apps and agents / Automated by agents") → fila de logos grandes sin texto (Meta, DoorDash, OpenAI, SpaceX, Polymarket) → secciones de 56 px, cada una **demostrada con el producto real de un cliente**: el chat de Notion AI ("How can I help you today?"), la landing de Zapier y la documentación de Mintlify; en una columna lateral, una frase con un número ("Zapier serves over 100 million monthly website visits on Vercel.") + una lista "Features" de 4 productos; la posición del título y del visual se alterna → "Recently shipped": bento de 2 columnas (Backends, Agents con burbujas "Pulled Q3 revenue from the warehouse. EMEA grew 18%, ahead of plan.", Sandbox) → CTA "Built by you, or your agents" + "Deploy now" + "Onboard your agent" con ícono de copiar → footer por categorías.

**Qué la distingue:** casi todo en escala de grises; el único color es el de las capturas de los clientes. La prueba **es** la sección, no un bloque aparte.

**Patrones para copiar:**
1. **Función demostrada con un caso.** Grilla de 12 columnas: título en las columnas 1-7; visual en las columnas 1-9 (o 4-12, alternando); en las columnas restantes, una frase de 20 px (sujeto en negro + resto en gris) y una lista de 4 funciones en 13 px. En la hackathon, el "cliente" es el caso de la demo: "Doña Rosa encontró palta a $3.490 en Ñuñoa en 12 s".
2. **Frase en dos tonos.** `<p><span class="text-foreground">Afirmación corta.</span> <span class="text-muted-foreground">Explicación más larga.</span></p>` en 20-48 px. La usan Stripe, Linear, Raycast y Vercel: jerarquía sin agregar un subtítulo.
3. **CTA que copia.** Un botón secundario con el texto del comando o del prompt y un ícono de copiar (`navigator.clipboard.writeText`), que al hacer clic muestra "Copiado" durante 1,5 s.

### 2.5 Buk (buk.cl): SaaS chileno, prueba local y una demo de IA en la landing

**Estructura (14.028 px):** barra superior "¿Quieres ver una demostración sin costo?" + "Ver demo gratis" → hero celeste centrado (pill en mayúsculas "SOFTWARE DE RECURSOS HUMANOS Y FINANZAS", que es su `h1` SEO: **no lo copies**; título de 56 px, Urbanist 600, "Tú decides. Buk lo ejecuta."; 2 botones) → **captura del producto ("Hola María", Mi espacio, Solicitar vacaciones) que sale de capas redondeadas apiladas** (azul, azul marino y celeste con líneas diagonales) y queda cortada en el borde del viewport → **muro de 6×3 celdas con clientes chilenos reales** (Falabella, BICE, WOM, Teletón, Turbus, TECHO), cada una con "+" para abrir el caso → banda azul marino con una pila 3D de paneles de vidrio en perspectiva que listan los módulos → IA en zigzag: 3 recortes de interfaz sobre marcos con degradado (kanban "Postulantes · 34 / Seleccionados · 4" con nombres y notas; chat de Buk AI: "¿Cómo se calcula el impuesto único?"; borrador de correo de bienvenida) con etiquetas de verbo ("ANALIZAR", "AYUDAR", "CREAR") → **recomendador interactivo**: "¿No sabes qué módulo de Buk necesitas? Cuéntanos tu problema" con un formulario a la izquierda y "Tu recomendación aparecerá aquí" a la derecha → bento de 2 + 3 con recortes de interfaz, mapa de Latinoamérica y una tarjeta de métricas ("+1.5M liquidaciones procesadas al mes", "+760.000 documentos digitales", "**36X Más rápido revisando CVs, de 6 horas a 10 minutos**") → fotos + números enormes en peso fino (4,9/5 · 60 % · <30 seg · 90 % · 100 %) alineados a la derecha con su etiqueta a la izquierda y separadores → testimonios en video (cada tarjeta de un color de marca distinto, personas reales con nombre y cargo) → biblioteca de ebooks → certificaciones locales (ISO 27001, SOC 2, Previred, SII, Dirección del Trabajo, Empresa B) → FAQ → CTA → footer.

**Qué la distingue:** credibilidad local (clientes e instituciones chilenas que el jurado reconoce), números con antes y después, y **una demo de IA dentro de la landing**.

**Patrones para copiar:**
1. **La landing como input del agente.** Una sección a 2 columnas: a la izquierda, un textarea "Cuéntanos tu problema" + botón; a la derecha, un panel que primero muestra un estado vacío ("Tu recomendación aparecerá aquí", con skeletons difuminados) y después la respuesta real del agente. Es la mejor forma de explicar "cómo funciona" en una hackathon: el jurado lo prueba sin salir de la landing.
2. **Número con antes y después.** "36X" en 32 px + una línea de 13 px: "Más rápido revisando CVs, **de 6 horas a 10 minutos**". El multiplicador solo no convence; el antes y el después sí.
3. **Producto que sale del fold.** La captura real dentro de 2 o 3 capas `rounded-t-[48px]` apiladas con un desfase de 24-32 px (en colores de la marca), cortada justo en el borde inferior del viewport para invitar a hacer scroll.
4. **Prueba institucional local.** Celdas con logos de entidades que el jurado conoce (SII, CMF, Mercado Público, ChileCompra, municipios), usadas como **fuentes de datos**, no como clientes.

### 2.6 Linear (linear.app): el estándar de la pantalla de producto oscura

**Estructura (9.990 px):** fondo `#08090A`; hero **alineado a la izquierda** (64 px, Inter 510, tracking -1.4 px ≈ -2.2 %), subtítulo gris de 1 línea y **sin botones**: solo un enlace de texto "New · Loops →" alineado a la derecha, a la altura del subtítulo → **captura del producto de 1290 px** (vista de una incidencia con el panel del agente: "Fix the dimmed ride rows…", "**Worked for 10 sec**", "Changed 2 files **+22 −10**", "Draft PR"), con una luz gris que sube desde abajo → logos (OpenAI, Vercel, Figma, Cursor, Ramp) + leyenda en mono de 11 px → frase en dos tonos de 48 px → 3 columnas "FIG 0.1 / 0.2 / 0.3" con dibujos isométricos de línea, separadas por líneas verticales de 1 px y sin tarjetas → 4 capítulos (Intake, Planning, AI, Build): cabecera de 2 columnas (título de 48 px a la izquierda; descripción de 20 px + "Learn more →" a la derecha) + composición de **2 paneles reales superpuestos** (hilo de Slack con "@Linear create issues and assign to me" sobre un kanban con ENG-926 y "TypeError: Cannot read properties") + fila de enlaces a funciones → Changelog → 2 testimonios en proporción 2:1 (cita de 34 px; uno pastel con degradado y otro amarillo neón) + "Linear powers over **50,000** product teams" → CTA de 72 px "Built for the future. Available today." → footer.

**Qué la distingue:** el producto **es** el hero. El agente se muestra trabajando, con métricas de su trabajo (tiempo y archivos cambiados).

**Patrones para copiar:**
1. **Producto bajo el título, iluminado.** Título a la izquierda en `max-w-[720px]`; 80-120 px bajo el subtítulo, la captura a `max-w-[1290px]` con `rounded-xl`, borde de 1 px `white/10` y, detrás, un `radial-gradient(ellipse at bottom, rgba(255,255,255,.15), transparent 70%)`. Es el único efecto del hero.
2. **Resumen del trabajo del agente.** En el panel del agente: "Trabajó 10 s ▸" (desplegable con la traza), resultado en una línea y un diff o conteo ("Revisó 4 ferias · descartó 1"). Comunica autonomía y transparencia en una sola tarjeta.
3. **Capítulos con composición variable.** Misma cabecera en todos (título en las columnas 1-6, texto en las columnas 8-12); el visual cambia en cada capítulo y usa 2 paneles superpuestos (el de adelante desplazado -40 px en x y +40 px en y, con sombra `0 20px 60px rgba(0,0,0,.5)`).

### 2.7 Stripe (stripe.com): datos vivos y un bento con interfaces reales

**Estructura (15.077 px):** barra de anuncio → hero alineado a la izquierda: **línea de dato vivo** "Global GDP running on Stripe: 1.75906566%" (el número cambia en tiempo real), título en dos tonos de 48 px en **peso 300** (sohne) a lo largo de 4 líneas, botones de radio pequeño (~4 px) "Get started ›" + "Sign up with Google"; **cinta de degradado de la marca** (naranjo, rosado y morado) que sale por la esquina superior derecha → franja de logos con bordes → "Flexible solutions…" en dos tonos de 32 px → **bento desigual** (fila de 2/3 + 1/3, fila de 1/3 ×3, fila completa); cada celda tiene un título de 26 px + una interfaz o animación real (medidor "Tokens used in the last 30 days 1,500,000,000", formulario de tarjeta, tarjeta Visa, globo de puntos, tabla "Connected Accounts" con estudios de yoga y montos) + botón de expandir → banner de evento → banda oscura "The backbone of global commerce" con 4 cifras con contexto ("$1.9T in payments volume processed in 2025", "99.999% historical uptime") y una explosión de partículas → casos por pestañas con foto a todo el ancho → 3 columnas con íconos de línea de 16 px, entrada en negrita + continuación en gris + "Read the guide ›" → testimonio centrado con avatar pequeño → sección para desarrolladores con **un diagrama de arquitectura** (ERP, CRM y Subscriptions arriba; "stripe" al centro; Orchestration → PSP abajo) → "500M+ API requests per day" → noticias → footer.

**Patrones para copiar:**
1. **Dato vivo sobre el título.** Una sola línea de 13 px: etiqueta en negro + número en gris que avanza (`requestAnimationFrame`, con 6-8 decimales). No es un eyebrow: es una prueba en movimiento. Úsalo solo con un dato que de verdad cambie (licitaciones procesadas hoy, precio actualizado a las 11:30).
2. **Bento con mini interfaces.** Grilla de 3 columnas con `gap-4` y celdas de altura fija (480 px); en cada celda, título arriba a la izquierda (22-26 px, peso 300-400) y una pieza real de interfaz anclada abajo o recortada por el borde. Tamaños desiguales según la importancia.
3. **Diagrama de arquitectura como "cómo funciona".** Fuentes en una fila de chips arriba → el agente al centro (logo) → acciones o resultados abajo, unidos por líneas punteadas de 1 px, con un punto de luz que recorre las líneas (`motion` sobre `pathLength` o `offset-path`).

### 2.8 Raycast (raycast.com): el producto en un escritorio y la traza del agente

**Estructura (16.028 px):** hero oscuro y centrado: título de 64 px en 600 sobre **haces diagonales de luz en rojo de marca**; **un solo botón** "Download for Mac" + microtexto en mono ("macOS Tahoe and Apple Silicon required · Install via Homebrew") → "Take shortcuts, not detours." (20 px, dos tonos) → **el producto dentro de un escritorio macOS** (barra de menú con "Lunch · 37m left" y "Mon Jun 22 9:41 AM") con **un dock de 5 funciones**: al hacer clic se cambia la ventana (Clipboard History con colores hex reales, URLs y "Copy to Clipboard ↵") + pie en dos tonos → teclado de fondo con funciones escritas en las teclas ("Fast. Think in milliseconds.") → carrusel de extensiones (cada tarjeta teñida con el color de la app: Linear azul marino, Google Translate azul, Spotify verde, cada una con una mini demo) + pestañas de categoría → una de las pocas etiquetas de la página, "AI AGENT" en mono rojo → "Meet your new virtual assistant" + chat con **traza de herramientas** ("Fetching assigned tasks", "Fetching issue details 5", "Create Things task 5") y la respuesta → tarjetas de Quick AI con el prompt escribiéndose → testimonios de personas reales (Guillermo Rauch, Marques Brownlee) con "**Favorite Feature:** AI Chat / **Top Extension:** Notion Search" y la cita con la frase clave en blanco y el resto en gris → más secciones → footer.

**Patrones para copiar:**
1. **Escritorio con dock de funciones** (reemplaza la grilla de features). Un marco de 1290 px que simula el entorno (barra superior con hora real), la ventana del producto al centro y abajo un dock de 4-5 íconos de 48 px; el activo se ve más grande y con una etiqueta encima. Al hacer clic, la ventana cambia de contenido con un `crossfade` de 200 ms.
2. **Traza del agente en el chat.** Mensaje del usuario → lista de pasos en 14 px gris con ícono de estado (spinner → check) y contador ("Revisando ferias · 4") → respuesta final en texto normal. Es justo lo que hace la pantalla del agente de Casera: debe estar también en la landing.
3. **Testimonio atado a una función.** Si hay una persona real: nombre, @, rol + "Función favorita: X" + una cita con la frase clave resaltada (`text-foreground`) y el resto en `text-muted-foreground`.

### 2.9 Fintoc (fintoc.com): tipografía editorial y microinteracciones con datos chilenos

**Estructura (10.118 px):** hero negro: **título enorme en mayúsculas y peso light**, partido en dos bloques en diagonal (arriba a la izquierda "EL SISTEMA OPERATIVO", abajo a la derecha "DE PAGOS PARA ESCALAR TU NEGOCIO") que cruza una **esfera azul luminosa con anillos concéntricos de 1 px**; sin botones → "+1200 empresas confían en nosotros" + 6 celdas de logos chilenos (Mercado Pago, CMR Falabella, WOM, Bci, sencillito, tenpo) → video del producto → lanzamiento con un ícono 3D de líneas en neón → secciones blancas: etiqueta en mono (pill: no la copies) + título centrado de 42 px + **tarjetas divididas** (mitad texto: título de 24 px + gris + "Conoce más ›"; mitad panel con degradado azul + una microinteracción de interfaz) que alternan de lado: switches de medios de pago con logos reales de bancos chilenos, un estado brillante "Buscando mejor adquirente.", un formulario "Agendar pago / Suscripción Mensual $150.000 / Confirmar pago mensual" → IA en 3 columnas → "Flexible por diseño" con código → CTA → footer con cabeceras en mono.

**Patrones para copiar:**
1. **Tarjeta dividida con un cambio de estado.** `grid-cols-2` con borde de 1 px; la mitad visual tiene un degradado de la marca y **una sola** pieza de interfaz que cambia (un switch que se activa, un estado con `text-shimmer`, un botón que pasa a "Confirmado"). Muestra la función funcionando en vez de describirla.
2. **Título tipográfico como imagen.** Un solo título de 80-96 px en peso 300, partido en 2 bloques alineados a esquinas opuestas, con el objeto de marca en el cruce. Las mayúsculas funcionan aquí porque el título **es** la imagen; no es lo mismo que un eyebrow de 12 px.

### 2.10 Escala tipográfica observada

| Sitio | Hero (px / peso / tracking) | Títulos de sección | Lectura |
|---|---|---|---|
| Notion | 80 / 500 | 54 / 500; pies de 16 / 500 | Pocas medidas y muy separadas |
| Linear | 64 / 510 / -1.4 px | 48 / 510 / -1.06 px; CTA 72 | Peso medio, tracking ~-2 % |
| Vercel | 64 / 400 / -3.84 px | 56 / 450 / -3.36 px | Tracking muy cerrado (-6 %) |
| Stripe | 48 / 300 / -0.96 px | 32 / 300; celdas 26 / 300 | Fino, largo, en dos tonos |
| Sanity | ~64 / 400 | 48 / 400 / -1.68 px; 60 / -2.4 px | Fino + mono de 13 px para etiquetas |
| Raycast | 64 / 600 / -1.28 px | **20 / 500** (dos tonos) | Las secciones se presentan en pequeño y el producto manda |
| Buk | 56 / 600 | 48 / 600; H3 32 | Más pesado, tono amable |
| Duolingo | **32** / 700 | 48 / 700 en minúscula; 64 en bloques | La ilustración manda, no el título |
| Fintoc | ~80 en mayúsculas / light | 42 / 500; H3 24 | Contraste entre un hero enorme y secciones contenidas |

Regla práctica: **hero de 56-72 px en peso 400-510 con tracking de -2 % a -4 %; secciones de 40-48 px en el mismo peso; texto de 16-18 px**. Usa el peso 600-700 solo si la marca es lúdica (Duolingo, Buk).

---

## 3. Patrones para reemplazar

| Patrón de IA | Alternativa 1 | Alternativa 2 |
|---|---|---|
| **"Cómo funciona" 1-2-3 en tarjetas** | **Recorrido con panel fijo (Sanity):** a la izquierda, 3 bloques de texto de ~70vh cada uno; a la derecha, `sticky top-24` con la interfaz real que cambia de estado según el bloque visible (`useScroll` + `useTransform` de `motion`, o `IntersectionObserver`). El paso activo se marca con el texto en `text-foreground` y los demás en `text-muted-foreground/50`, sin números. | **La traza del agente dentro de la captura (Linear, Raycast):** una sola ventana del producto donde los pasos se completan en vivo ("Consultando 4 ferias… ✓", "Revisando stock a las 11:30… ✓") y termina en la respuesta. O un **diagrama** fuentes → agente → resultado (Stripe). |
| **Grilla de 3 features con ícono en un círculo** | **Pies de foto bajo un visual grande (Notion, Linear):** una sola captura de 1290 px + 3 columnas de texto debajo, sin tarjetas ni íconos, separadas por líneas de 1 px. | **Tarjeta dividida texto \| interfaz (Fintoc):** 2 o 3 filas a lo ancho, cada una con una microinteracción que cambia de estado. |
| **Hero centrado + 2 botones + manchas de degradado** | **Título a la izquierda + producto iluminado debajo (Linear):** 1 botón o un enlace de texto; la luz sale de detrás del producto. | **Título centrado + video del producto que se escribe solo en el mismo viewport (Notion)**, sobre un fondo de marca (shader de Paper Shaders con la paleta). |
| **Tarjeta decorativa inclinada o mockup falso** | **Producto que sale del fold en capas apiladas (Buk)**, cortado en el borde inferior. | **Escritorio con dock de funciones (Raycast)**: el producto en su contexto real. |
| **Eyebrow sobre el título** | Nada: el título se sostiene solo. | **Dato vivo (Stripe)** o una **lista lateral de 3 líneas** a la derecha del hero (Vercel). |
| **Manchas difusas de degradado** | **Un objeto de marca con forma y dirección**: cinta (Stripe), haces (Raycast), esfera con anillos (Fintoc). | **Fondo pintado o shader solo detrás de la ventana del producto (Notion)**, como marco y no como fondo de la página. |
| **"Trusted by" con logos inventados** | **Celdas de fuentes de datos** (SII, Mercado Público, CMF) con borde de 1 px (Fintoc, Buk). | **Logo + métrica en la misma celda (Sanity)**, solo si hay un piloto real. |
| **Testimonios con avatar y 5 estrellas** | Omitirlos en 24 h. | **Testimonio atado a una función (Raycast)** o **cita grande de 32-34 px con nombre, cargo y empresa (Linear, Sanity)**, solo si la persona es real. |
| **Banda de 4 estadísticas redondas** | **Un número con antes y después (Buk):** "de 40 min a 12 s". | **Dato vivo que avanza (Stripe)** o **número enorme en peso fino con etiqueta y separador (Buk 4,9/5)**. |
| **Precios en 3 planes** | Omitir. | Una línea de modelo de negocio bajo el CTA final. |
| **Bento con cajas vacías** | **Bento con mini interfaces de estados reales y tamaños desiguales (Stripe, Buk).** | Una sola captura grande bien encuadrada. Mejor una buena que seis vacías. |
| **Grillas de tarjetas iguales** | **Proporciones 2:1 o 2/3 + 1/3 (Linear, Stripe).** | **Lista o tabla con datos reales** (Casera: una tabla de ferias × productos con el más barato marcado), que se escanea mejor que 4 tarjetas. |
| **CTA final en banda con 2 botones** | **Título de 72-80 px sin banda + 1 botón (Notion, Linear).** | **El input del producto como CTA (Buk)** o **botón que copia un prompt (Vercel)**. |
| **Todas las secciones con el mismo ritmo** | **Capítulos con la misma cabecera y una composición distinta (Linear).** | **Alternar densidad**: una sección a todo el ancho (producto) y luego una contenida (texto + dato), como Sanity con sus bandas grises. |
| **Copy de relleno** | **Verbo + objeto + número**: "Six markets go live in 6 days. Germany is blocked." | **Frase en dos tonos**: afirmación en negro + explicación en gris (Stripe, Vercel). |
| **Mono como adorno** | Quitarlo. | Un **sistema** como el de Sanity: mono solo para etiquetas de interfaz, comandos y fuentes, siempre en el mismo tamaño. |
| **`fade-up` en cada sección** | **Movimiento solo en el producto**: texto que se escribe, traza que se completa, número que sube. | **Un momento de scroll** (panel fijo o producto que crece del 90 % al 100 % al entrar), y el resto quieto. |

---

## 4. Receta para una landing de hackathon (24 h)

Objetivo: que en 10 segundos el jurado vea **qué hace el agente, con qué datos y que de verdad funciona**. Tiempo total: 2 a 3 horas, después de que la pantalla del agente ya funcione (la landing se construye con piezas del producto, no al revés).

**1. Nav (15 min).** Logo + nombre a la izquierda; a la derecha, 1 enlace ("Cómo decide") y 1 botón ("Probar la demo"). Sin menú desplegable.

**2. Hero con el momento real del producto (60 min).** Es lo más importante.
- Título de 56-72 px en peso 400-510, tracking de -2 % a -4 %, alineado a la izquierda, con una frase que solo tu producto puede decir. Subtítulo de 1-2 líneas, 18 px, en gris.
- **Un** botón primario a la demo. Si hace falta un segundo, que sea un enlace de texto con "→", no un botón con borde.
- Debajo (o a la derecha, en un 55-60 % del ancho): **el componente real** de la pantalla del agente, renderizado con un caso grabado (fixture de una ejecución real): input escribiéndose → traza que se completa → resultado. Ancho de 1100-1290 px, `rounded-xl`, borde de 1 px.
- El único efecto de la página va **detrás del producto**: un shader o degradado de la paleta (Paper Shaders `MeshGradient`/`GrainGradient`) o una luz radial desde abajo. Nada de manchas en las esquinas.
- Sin eyebrow, sin pill y sin logos inventados.

**3. Una sección de prueba con datos reales (30 min).** Una tabla o lista densa con datos reales, fuente y hora ("Precios de 4 ferias de Santiago · fuente: ODEPA y vendedoras · 28-nov 11:30"). Debajo, una fila de celdas con las fuentes de datos o APIs que usa el agente. Si algún dato es simulado, avísalo en una nota al pie y no junto al dato principal.

**4. El agente trabajando en vivo (45 min).** Elige **una**:
- **Input en la landing** (Buk): textarea + panel de respuesta que llama al agente real, con la traza visible.
- **Recorrido con panel fijo** (Sanity) de 3 estados del producto, sin números.
- **Diagrama** fuentes → agente → resultado (Stripe), con un punto de luz recorriendo las líneas.

Si incluye una acción sensible, muestra la **aprobación humana** (Sanity: "Revisión requerida" + Aprobar / Descartar).

**5. Un número honesto (15 min).** Uno solo, medido por ustedes, con antes y después y con el método en una línea: "**12 s** para saber dónde comprar · antes: 4 llamadas y ~40 min · medido en 3 pruebas el 28-nov". Número de 64-96 px en peso 300-400 + etiqueta de 14 px.

**6. CTA final (15 min).** Título grande (72 px) + 1 botón a la demo, o el input del producto repetido. Sin banda de color con dos botones.

**7. Footer de una línea (5 min).** Nombre · equipo · evento · fuentes de datos · enlace al repo.

**Qué omitir en 24 h:** precios, testimonios, logos de clientes, FAQ, blog, newsletter, sección de equipo, banda de estadísticas, carruseles, sistema de ilustraciones, toggle de modo oscuro, más de una página de marketing y animaciones de entrada por sección.

**Ejemplo aplicado: Casera rehecha con la receta.** Hero: "¿A cuánto está la palta hoy?" a la izquierda, sin eyebrow; botón "Pregúntale a la feria". Debajo, la pantalla del agente real reproduciendo la pregunta "¿Dónde encuentro paltas baratas hoy?" → traza ("Reviso qué ferias abrieron · 4 abiertas", "Reviso cuánto queda a las 11:30") → la tarjeta "Te recomiendo: Feria Libre Exequiel Fernández, Ñuñoa · $3.490/kg · Descarté Zapadores · quedan ~2 kg", con un degradado verde contenido detrás de la ventana. Prueba: la tabla de 4 ferias × 3 productos con el precio más bajo marcado y la fuente con hora, en lugar de 4 tarjetas iguales. En vivo: el input "Pregúntale a la feria" en la misma landing. Número: "Ahorras $1.500 por kilo frente a la feria más cara". CTA final: "¿Tienes un puesto? Publica tus precios desde el celular" + 1 botón. Se eliminan las tres tarjetas 1-2-3 y la boleta inclinada.

**Antes de entregar:** captura en 1440×900 y 390×844, revisa la sección 1 señal por señal y anota en `DECISIONS.md` qué señales quedaron y por qué.
