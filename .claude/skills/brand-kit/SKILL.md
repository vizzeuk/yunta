---
name: brand-kit
description: Construir dentro del producto una página /brand interactiva donde Vicente ve y vota opciones de marca (dirección, paletas, tipografías, componentes clave, fondos, movimiento, logotipo) aplicadas al producto real, con sus votos guardados en .hack/brand-votes.json; el designer aplica lo elegido. Así el diseño se lidera en conjunto, no lo decide el designer solo. La usa el designer al inicio y en cada iteración de diseño.
---

# Brand kit en conjunto

El designer no decide solo. Construye una página donde Vicente **ve las opciones aplicadas al producto real y vota**. Lo que Vicente vota, manda. El modelo es el brand kit de su portafolio: una página `/brand` con secciones de opciones, una barra para cambiar en vivo y votos guardados en un JSON que el equipo lee.

Es código del producto que se escribe en el evento, no una plantilla traída: lo construyes desde cero con este procedimiento.

## 1. Cuándo
- Al inicio, apenas hay idea elegida (en paralelo a las preguntas de valor del brief). Ninguna pantalla del producto se construye antes de que Vicente vote al menos la dirección, la paleta y la tipografía.
- En cada iteración de diseño: si aparece un componente clave nuevo, agrégalo a `/brand` con 2-3 variantes y pide voto.

## 2. Qué tiene la página `/brand` (en este orden)
Todo se muestra **con el contenido real del producto** (el titular real, montos reales, la decisión real del agente), nunca con "Lorem ipsum" ni ejemplos genéricos.

1. **Barra de control fija** arriba: selects de dirección, paleta, tipografía de títulos y de texto. Al cambiarlos, **toda la página se re-pinta en vivo** (variables CSS). Botón "Guardar votos".
2. **Direcciones visuales (2 o 3):** cada una con nombre, una frase de cómo se siente, 2-3 referencias reales (producto + por qué; captura de su página pública con Playwright en `.hack/shots/ref-<marca>.png`, o vía Refero Styles) y una mini-composición de la pantalla principal en esa dirección.
3. **Paletas (3):** muestras grandes con roles (fondo, superficie, texto, marca, acentos, estados), contraste verificado, y un **laboratorio**: inputs de color para ajustar cualquier rol y ver el cambio en vivo.
4. **Tipografía de títulos (4-6 candidatas)** con el titular real del producto a 56-72 px, y **de texto (2-3)** con un párrafo real. Nunca Bricolage Grotesque.
5. **Componentes clave en contexto (3-4):** los momentos de la demo según `knowledge/diseno/patrones-app.md`, por ejemplo la decisión del agente con su razón, el panel de aprobación y el número del resultado. Cada uno en 2-3 variantes.
6. **Fondos y efectos (2-3):** opciones del catálogo `knowledge/diseno/` (por ejemplo un shader de `@paper-design/shaders-react`, un objeto de marca, una textura), aplicados al hero o a la superficie principal.
7. **Movimiento (2):** cómo entra la traza del agente y cómo aparece el resultado. Con botón "reproducir".
8. **Logotipo o wordmark (3):** con la tipografía elegida; simple, legible en pequeño.
9. **Resumen:** las elecciones actuales y los votos, en una tabla.

En cada opción: **sí / no** y un campo de nota. El voto de Vicente es la decisión; la nota es instrucción.

## 3. Cómo se guardan los votos
- **Si son dos personas:** la barra de control tiene un selector "Vota: Vicente / <socio>" y los votos se guardan por persona (`votes.vicente`, `votes.<socio>`). Lo que eligen ambos va directo; donde no coinciden, el designer arma una opción que combine y la ponen a votar de nuevo. Manda quien decide diseño según EQUIPO.md.
- Estado en el cliente con `localStorage` (sobrevive a recargas).
- "Guardar votos" hace `POST /api/brand-votes` con `{ choices, votes, notes, lab }`.
- La ruta escribe **solo** `.hack/brand-votes.json` (con `savedAt`) y responde 404 si `NODE_ENV !== "development"`. Valida que el cuerpo sea JSON de menos de 50 KB y que la petición venga del mismo origen (`Origin`/`Host` = 127.0.0.1). No acepta rutas ni nombres de archivo del cliente.
- `.hack/brand-votes.json` es memoria compartida: el designer lo lee antes de cada iteración de diseño.

## 4. El ciclo con Vicente
1. Construye `/brand` (primera versión en 20-30 min; no tiene que estar perfecta, tiene que mostrar opciones reales).
2. El líder le pasa a Vicente `http://127.0.0.1:3000/brand` y le pide votar y guardar. **Espera.**
3. Lee `.hack/brand-votes.json`, aplica lo elegido a los tokens del producto (`app/globals.css`, `lib/brand.ts`), escribe la dirección elegida en la línea **Marca** de `.hack/BRIEF.md` (con sus referencias en `.hack/shots/ref-*.png`, skill `design-kit` §1) y anota en `DECISIONS.md` los tokens y las notas que dejó.
4. Si las notas piden cambios, haz una segunda ronda solo de esas secciones.
5. En cada checkpoint visual, Vicente puede volver a `/brand` y cambiar de opinión: se vuelve a aplicar.

**Simulacro automático (sin Vicente):** elige tú la opción más distintiva de cada sección, guarda los votos como `[supuesto]` y sigue.

## 5. Co-creación: lo de Vicente + lo del designer
- Lo que Vicente **elige** (selección en la barra o botón "Elegir") va a la pantalla, aunque no le haya puesto "sí" a cada cosa. Sus "no" se descartan.
- El designer no se limita a ejecutar votos: donde ve una mejora coherente con lo elegido, la implementa y la agrega a `/brand` marcada **"propuesta del designer"**, para que Vicente la vote en la siguiente vuelta.
- Se itera en vivo, cuantas veces haga falta: tipografías, colores, componentes, efectos. Cada vuelta: cambios en `/brand` → Vicente vota → se aplica.

## 6. Inspiración de Vicente en cualquier momento
Antes de la primera versión de `/brand`, lee `knowledge/ideas-vicente/INBOX.md`: ahí Vicente deja links, librerías, animaciones e ideas que vio antes del evento. Propón como **opciones para votar** las que calcen con el producto (no todas, y nunca como decisión tomada). Si una librería es nueva, pide al `researcher` revisar instalación y compatibilidad antes de usarla.

Vicente puede mandar en el chat, cuando quiera: una **imagen o captura** (pegada en el chat), un **link** (un dashboard, una landing, una app), el nombre de una **librería** o una idea suelta ("algo como el resumen de gastos de Ramp"). El líder se la pasa al designer (o Vicente usa `/inspiracion`), y el designer:
1. La analiza: qué la hace buena (layout, tipografía, color, densidad, movimiento). Si es un link, la captura con Playwright y la guarda como `.hack/shots/ref-<nombre>.png`. Si es una librería, revisa `knowledge/diseno/` o su documentación.
2. La convierte en **una opción nueva en `/brand`** aplicada al contenido real del producto (no una copia de la referencia), en unos 15 minutos.
3. Le pide a Vicente que la vote.

## 7. Los votos son de este proyecto
`.hack/brand-votes.json` vale solo para el producto actual. Nunca se copia al kit, a `knowledge/` ni a otro proyecto como base o recomendación: cada producto parte de opciones nuevas pensadas para él.

## 8. Calidad
- La página `/brand` también debe verse bien: es la primera impresión de Vicente sobre el equipo de diseño.
- Captura de `/brand` en `.hack/shots/brand-*.png` para la interfaz de Hack Kit.
- No se muestra al jurado: el enlace a `/brand` no aparece en la navegación del producto.
