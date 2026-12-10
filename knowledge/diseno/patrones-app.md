# Patrones de app: pantallas de producto que se entienden solas, no un panel de admin genérico

Observado el **3-dic-2026** con Playwright en 1440×900, mirando la **interfaz real** cuando era pública: la demo abierta de Mercury (`demo.mercury.com`, la app con datos de ejemplo), el tour interactivo de Ramp Bill Pay (`ramp.com/explore-ap`, 17 pasos sobre capturas HTML de la app), capturas de producto en las páginas de Cursor, Linear, Attio, Vercel Observability, Stripe (Invoicing, Radar y un dashboard en Refero), Notion AI, Raycast AI y Fintoc. Los tamaños, pesos y colores salen del `getComputedStyle` cuando se pudo medir; si no, se marcan con `~` (medidos sobre la captura). Brex no se pudo observar: la página revisada no muestra la interfaz, así que no se usa como referencia.

Las capturas están en `.context/apps/` (fuera del repo, tienen copyright): no se copian a `knowledge/` ni al proyecto. Las más útiles: `ramp-ap-step13.png` (recomendación del agente), `ramp-ap-step14.png` (liberar pagos), `ramp-ap-bills.png` (bandeja con alertas en línea), `mercury-demo-task-approval.png` (aprobación), `mercury-demo-billpay.png`, `mercury-demo-command-answer.png`, `cursor-home-p01.png` y `cursor-home-p03.png` (agentes trabajando), `attio-home-p07.png` (herramientas usadas) y `sheets/` (hojas de contacto 2×2).

Cómo usar este archivo:
- **Antes de construir la pantalla principal:** lee la sección 5 (receta de 24 h) y elige los patrones de la sección 3 que cuentan tu historia.
- **Antes de entregar o pulir cualquier pantalla de producto:** captura en 1440×900, pásale la lista de la sección 1 señal por señal y haz la prueba del extraño (sección 4). Si la pantalla también es la portada, pásale además la lista de [patrones-landing.md](patrones-landing.md).

Complementa `patrones-landing.md` (landings) y las reglas del `README.md`. Aquí se habla de la app: lo que ve el jurado cuando hace clic en "Probar la demo".

---

## 0. El caso Cuadra (simulacro 5)

Capturas: `harrisburg/.hack/shots/final-1-0-inicio.png` a `final-1-9-ahorro.png`. Cuadra es un agente que cobra facturas vencidas de una pyme chilena: lee lo que respondieron los clientes, decide por factura, la dueña aprueba el lote, el cliente paga y el pago se concilia solo, con un registro auditable. Funcionaba y era seguro. Al abrirla, Vicente dijo: "no entiendo qué es, se ve horrible, se ve tan simple, cualquier IA barata lo hace". Razones, en orden de peso:

1. **No dice qué es.** El encabezado es "Cuadra · Distribuidora Los Aromos SpA · cartera vencida al 2 dic 2026". Nombre + cliente + fecha: nada dice "cobro tus facturas vencidas y tú solo apruebas". La única pista está en una línea gris de 13 px junto al botón: "El agente todavía no revisó la cartera. Nada sale sin tu aprobación."
2. **La tabla es toda la interfaz.** 9 filas × 7 columnas ocupan dos tercios de la pantalla. Lo valioso (la respuesta del cliente entre comillas, la decisión y el razonamiento) queda metido en celdas de ~160 px con texto de 13 px. La mejor idea del producto, la columna "Un recordatorio habría…" (lo que habría hecho mal un cobrador automático), es la última columna, en gris.
3. **Tres tarjetas KPI iguales, dos en $0.** "Cartera vencida $11.210.000", "Lote por aprobar $0" y "Recuperado hoy $0", todas del mismo tamaño, con montos en IBM Plex Mono de ~26 px. Al empezar, dos de los tres números protagonistas valen cero.
4. **Estados vacíos que no dicen nada.** La caja "Medido hoy" muestra "Aparece al revisar la cartera." dos veces; la tabla dice "Sin revisar" ×9 y el teléfono "Sin cobros enviados". La primera pantalla es la pantalla final con ceros.
5. **Un teléfono falso.** Un marco de celular de ~300×380 px a la derecha, vacío al inicio y después con una pill "pasarela simulada". Es un mockup dentro del producto (señal P6 de las landings), y además ocupa el lugar más visible después de la tabla.
6. **Herramientas de demo y de ingeniero en la vista principal.** El "Registro" lista eventos en snake_case (`demo_reiniciada`, `inyeccion_detectada`, `link_creado`) con hashes `#703fff6e` y pills "Info"; arriba, los botones "Probar webhook falso" y "Exportar JSON" tienen el mismo peso que la acción del producto. "Reiniciar demo" está en el header.
7. **El agente no se ve trabajando.** La traza son tres líneas grises de 13 px con un punto ("● Leyendo 6 respuestas de clientes…"). El momento en que la IA hace su trabajo es el elemento menos visible de la pantalla.
8. **Todos los botones pesan lo mismo.** "Revisar cartera" (azul, ~120×30 px) está junto a "Aprobar lote" deshabilitado, del mismo tamaño, en medio de la pantalla y no en el lugar que domina.
9. **La aprobación es un diálogo chico y translúcido.** Un modal centrado de ~560 px, con el fondo que se ve a través del texto, lista 3 cobros en 12-13 px y pide "Escribe el monto total para confirmar" (7003625). El total ($7.003.625) tiene el mismo tamaño que cada línea y no dice qué pasa después (quién recibe qué, por dónde, qué no se envía).
10. **Una sola escala de texto.** Todo entre 13 y 15 px; los títulos de bloque ("Registro", "Teléfono del cliente") son de 16-17 px en negrita; "Cuadra" de ~20 px. No hay nada de 28 px o más, salvo los montos en mono.
11. **Color sin jerarquía.** Fondo `#F6F6F3`, texto gris, un azul `#2342C4` y filas pintadas de crema, rosado y verde pálido. El color pinta filas enteras en vez de marcar lo excepcional; el único triunfo ("$3.423.545" recuperado, en verde) queda en la tercera tarjeta de arriba.
12. **Seis cajas con borde del mismo peso.** Tarjetas KPI, "Medido hoy", tabla, teléfono y registro: todo con borde de 1 px y radio de 8 px. Nada es el objeto principal.
13. **No hay historia.** Los estados (inicio → revisado → aprobado → pagado → conciliado) cambian el contenido de las celdas sin decir qué cambió. La historia existía en el guion de la demo, no en la pantalla.

**Lo que sí estaba bien y hay que conservar:** datos chilenos verosímiles (RUT enmascarado, CLP, nombres de pymes reales en tono), las **citas de los clientes** ("Contabilidad paga las tres juntas: un solo link por el total.") que son el mejor contenido del producto, la idea de "las 4 que el agente frenó", el contrafactual "un recordatorio habría…", la seguridad visible (inyección bloqueada, webhook falso rechazado) y el número medido ("Revisar → conciliado 11 s"). El problema no era el producto: era la puesta en escena.

---

## 1. Señales de app genérica o hecha por IA (checklist)

Cómo aplicarla: revisa la captura de 1440×900 de cada estado clave (inicio, agente trabajando, decisión, aprobación, resultado). **En la pantalla inicial no puede quedar ninguna con ★. En el resto, como máximo 2 señales sin ★ por pantalla.** Las que queden se anotan en `DECISIONS.md` con su motivo.

### Estructura y jerarquía

| # | Señal (cómo se ve en la captura) | Por qué se ve genérica | Qué hacer en su lugar |
|---|---|---|---|
| A1 ★ | **No hay frase de producto en contexto.** El header dice nombre + cliente + fecha, o "Dashboard". | Un extraño no sabe qué hace la app. Mercury saluda ("Welcome, Jane") porque todos saben qué es un banco; un producto nuevo de hackathon no tiene ese lujo. | Una línea con verbo + objeto + quién decide, en el encabezado de la pantalla: "Cuadra cobra las facturas vencidas de Los Aromos. Tú solo apruebas." (sección 5). |
| A2 ★ | **Fila de 3-4 tarjetas KPI iguales arriba** (etiqueta + número + subtítulo), sobre todo si alguna muestra $0 o "—" al inicio. | Es el primer bloque de toda plantilla de admin. No hay foco: cuatro números del mismo tamaño compiten entre sí. | Si van, que se comporten como en Mercury Bill Pay: son **filtros clicables** de la lista de abajo, el número va en la fuente display (28 px / 380), **solo uno lleva color** (Overdue en naranjo) y los ceros van en gris. Mejor todavía: un solo número protagonista con contexto (patrón e). |
| A3 ★ | **La tabla es toda la pantalla**, y el trabajo del agente vive en celdas. | Una tabla muestra datos; no cuenta qué pasó ni qué decidir. Así se ve un CRUD. | La lista es la **navegación**; el objeto seleccionado (la factura con la decisión del agente, su razón y su evidencia) es el **foco** (Ramp, Cursor, Mercury). Ver el patrón a. |
| A4 | **Todo en tarjetas con borde del mismo peso.** | Sin jerarquía; parece un tablero de widgets. | En Mercury y Ramp el contenido se apoya directo en la página; el borde se reserva para **un** objeto de decisión (la tarjeta "Ready to approve" de Ramp, con borde de color). |
| A5 | **Sin punto focal.** Al entrecerrar los ojos (o difuminar la captura 8 px) no destaca nada, o destaca el elemento equivocado (un teléfono, un logo). | La vista no sabe dónde ir. | Un elemento de 32-72 px (el número o el título del objeto) y un botón primario: deben ser lo primero que se ve al difuminar. |
| A6 | **Tres columnas de "productos distintos"**: tabla al centro, teléfono a la derecha y log abajo a la derecha. | Cada columna cuenta una historia distinta al mismo tiempo. | Una historia por pantalla. Lo secundario va a una pestaña (Registro), un panel lateral que se abre al seleccionar o un segundo momento de la demo. |
| A7 | **Sidebar con 8 secciones e íconos genéricos** de los que funciona una. | Promete un producto que no existe. | Sin sidebar (barra superior de 56 px) o un sidebar corto con lo que funciona y contadores reales (Mercury: "Tasks 11"; Ramp: "Bills 47"). |

### Datos

| # | Señal | Por qué se ve genérica | Qué hacer en su lugar |
|---|---|---|---|
| D1 | **Pills de estado en todas las filas, todas del mismo peso** ("Vencida" ×9 en gris). | Si todo tiene badge, el badge no informa. | El estado normal va sin decoración. Lo excepcional va con color y **con su razón**: Ramp agrega bajo la fila una línea "↳ Higher risk of fraud based on multiple signals" en 14 px / 300, color `rgb(183,64,24)`, sobre un fondo apenas tintado. |
| D2 | **Montos en monospace**, o mono usado para texto general. | Imita "lo técnico". Ni Ramp ni Mercury usan mono para el dinero. | Fuente proporcional con `font-variant-numeric: tabular-nums` (Ramp: Lausanne 14 px / 300, tabular). Mono solo para folios, RUT y hashes, en 12-13 px. |
| D3 | **Identificadores técnicos en la vista principal**: snake_case, hashes, "Exportar JSON", payloads. | Es la vista del ingeniero, no la del usuario. | Lenguaje humano ("Cuadra propuso cobrar F-4102 · $2.437.120"); el hash va a la derecha en mono de 11 px o en un detalle desplegable. |
| D4 | **Montos sin jerarquía**: el total con el mismo tamaño que cada línea. | El número que importa se pierde. | Mercury: $5,000.00 a ~32 px en la revisión, las cuotas a 16 px; centavos en superíndice en el saldo ($5,216,471<sup>.18</sup>). Ramp: "Total amount $727,315.64" a ~28 px, arriba de la lista por proveedor. |
| D5 | **Filas enteras pintadas de pastel** (crema, rosado, verde) para codificar estado. | Parece una planilla con formato condicional. | Color en el texto o en un punto de 8 px, y fondo tintado solo para la fila seleccionada o la línea de alerta. |

### El agente

| # | Señal | Por qué se ve genérica | Qué hacer en su lugar |
|---|---|---|---|
| G1 ★ | **No se ve al agente trabajando**: un spinner, un "Revisando…" o una línea gris. | El jurado no ve la IA, así que asume que no hay. | Una traza visible con verbo + objeto + resultado por paso, que se completa en vivo y después se resume en una línea: "Trabajó 7 s · leyó 6 respuestas · frenó 4 ›" (Cursor: "Worked for 14m 22s"; Linear: "Worked for 10 sec"; Attio: "2 tools used ›"). Patrón c. |
| G2 ★ | **Decisiones sin razón al lado**: un badge "Cobrar" sin el porqué, o el porqué escondido en una celda. | Una decisión sin razón no da confianza ni se puede aprobar. | Ramp: veredicto en color ("Ready to approve", verde, ~20 px) + **una frase de resumen** con entidades como chips + "Checks passed" con chips de evidencia ("Line 1", "$442K", "5") + 👍/👎 para corregir al agente. |
| G3 | **La IA solo existe como chat** (burbuja "Asistente IA" en la esquina). | Un chat genérico lo hace cualquiera. | La IA aparece **dentro del objeto de trabajo**: campos que el agente llenó marcados con un ✳ pequeño (Ramp), la alerta sobre la fila, el resumen en la factura. El chat es un modo aparte (Mercury "Command", Attio), no la única prueba. |
| G4 | **Destellos (✨), robots, "AI-powered", degradados morados en lo que hace la IA.** | Marca de agua de lo generado. | Un marcador funcional y chico: el ✳ de Ramp en los campos llenados por el agente, "Thought process ›" de Mercury, el nombre del modelo en gris (Linear: "Opus 5.5"). |
| G5 | **No se ve qué cambió.** Los estados cambian el contenido en su lugar. | Sin antes y después no hay historia ni impacto. | Un resumen de cambios (Linear: "Changed 2 files +22 −10") y un antes/después explícito (patrón b). |
| G6 | **El agente no dice qué NO hizo.** | La confianza viene de los límites: lo que frenó, lo que ignoró, lo que dejó para un humano. | Un grupo propio "Cuadra frenó · 4" con la razón de cada una. Ramp: "Flagged for review"; Linear: "Agents act on your behalf, but never in the dark". |

### Acciones y aprobación

| # | Señal | Por qué se ve genérica | Qué hacer en su lugar |
|---|---|---|---|
| C1 ★ | **Sin acción primaria obvia**, o 4-6 botones con el mismo peso. | Nadie sabe qué hacer después. | **Un** botón primario por estado, con verbo + objeto (+ monto si es dinero): "Revisar las 6 respuestas", "Enviar 3 cobros · $7.003.625". Lo demás es texto, ícono o va dentro de "⋯". |
| C2 ★ | **Aprobación en un modal chico centrado** (o un `confirm()`), sin consecuencias. | El momento más importante de un agente con permisos se ve como un aviso de cookies. | Panel lateral o pantalla dividida, con el total grande, "qué va a pasar" por ítem, el documento fuente al lado y el pie fijo con Rechazar / Aprobar (Mercury "Review", Ramp "Review payments"). Patrón d. |
| C3 | **Fricción falsa como seguridad**: "escribe el monto para confirmar". | Molesta y no explica nada. Escribir para confirmar se usa al borrar repositorios, no para aprobar pagos. | Seguridad visible: consecuencias resumidas, casillas por ítem para excluir, regla explícita ("sobre $5.000.000 se confirma deslizando"), separación de funciones (Ramp: "David Wallace was removed due to separation of duties"). Para el gesto: `slide-confirm` de Bencho o un botón de mantener presionado. |
| C4 | **Herramientas de demo o del jurado en la interfaz**: "Reiniciar demo", "Probar webhook falso", "Exportar JSON". | Rompen la ilusión de producto. | Al menú "⋯" de la barra superior o a atajos de teclado. Lo que sirve para el jurado (el webhook falso rechazado) aparece como **evento** en el registro, en rojo, no como botón. |

### Estados vacíos y primer uso

| # | Señal | Por qué se ve genérica | Qué hacer en su lugar |
|---|---|---|---|
| V1 ★ | **Estado vacío mudo**: "$0", "Sin datos", "Aparece al…", "No hay registros". | Desperdicia el momento en que el usuario más necesita entender. | El estado vacío **promete** lo que va a pasar y deja un solo botón: Mercury Command ("Let's see what the numbers say" + input + 2 prompts de ejemplo); Stripe ("Integration status · Make a test payment · Step 1/4" con barra de progreso); Mercury Home ("Try out Mercury for yourself" con 5 tareas por tipo de empresa). |
| V2 | **La pantalla inicial es la final con ceros.** | No hay arco: nada cambia de forma, solo de número. | Cada estado tiene su propio objeto focal: materia prima (respuestas sin leer) → trabajo (traza) → decisión (bandeja) → resultado (número grande). |

### Estilo visual

| # | Señal | Por qué se ve genérica | Qué hacer en su lugar |
|---|---|---|---|
| E1 | **Gris sobre blanco con un azul de plantilla** (`blue-600`, `#2342C4`) y nada más. | Es el valor por defecto de shadcn y Tailwind. | Neutros con temperatura (Mercury: texto `rgb(30,30,42)`, secundario `rgb(54,54,68)`; Ramp: `rgb(26,25,25)`) + **un** color de marca para la acción (Ramp: lima neón en "New bill" y "Release payments"; Mercury: índigo en pill) + colores semánticos reservados (verde = listo o cobrado, naranjo óxido = revisar, rojo = bloqueado). |
| E2 | **Una sola talla de texto** (13-15 px) y títulos en negrita de 16-17 px. | Sin escala no hay jerarquía. | Escala de la sección 2.11: título de página 28-40 px en peso 380-400, número focal 32-72 px en peso 300-400, cuerpo 14-15 px en 300-400 y etiquetas 12-13 px. Máximo 2 pesos por pantalla. |
| E3 | **Mockups dentro de la app**: un teléfono, un navegador o una tarjeta inclinada. | Simula en vez de mostrar. | El componente real: la página de pago del cliente como ruta propia (`/pagar/[id]`) abierta en otra ventana, o el correo real renderizado sin marco. En la vista principal, el efecto del lado del cliente aparece como actividad ("Hotel Mirador abrió el link · 12:41"). |
| E4 | **Sin movimiento, o el mismo `fade-up` en todo.** | Se ve muerta o se ve plantilla. | Movimiento solo donde hay trabajo o cambio: la traza que se completa, el ítem aprobado que sale de la bandeja, el número que sube una vez (patrones c, d y e). |
| E5 | **Avisos de honestidad junto al dato principal**: "Datos reales de esta demo, no supuestos", "pasarela simulada". | Le dice al jurado que lo que ve no es real, en el peor lugar. | Una nota al pie de la pantalla, en 12 px. Las proyecciones ("$592.500 al mes, con supuestos") van en una línea secundaria con "Ver supuestos ›", nunca a la altura del número medido. |

---

## 2. Cómo lo hacen los grandes

Cada ficha dice qué se observó, cuál es el objeto focal, cómo muestran el trabajo de la IA y qué copiar. Los detalles de layout están para implementarlos con Next + Tailwind + shadcn + `motion`.

### 2.1 Ramp Bill Pay (tour interactivo, 17 pasos): el estándar del agente que propone y el humano aprueba

**Lo observado.** Bandeja "Bills" con pestañas por etapa (Overview · Drafts · For approval · For payment · History) y filtros en chips ("Missing info", "Ready for review", "Queued"). Las filas son densas (vendor con logo de 32 px, "David Wallace · Feb 9, 2026" en gris, estado, monto tabular, folio, vencimiento y botón "Review" con borde), en Lausanne 14 px / **300**. **Las anomalías van en una línea propia bajo la fila**: "↳ This draft may be a duplicate of INV# R00372409. Make sure you're not paying twice." y "↳ Higher risk of fraud based on multiple signals", en naranjo óxido `rgb(183,64,24)` sobre un fondo tintado. Pie fijo: "1–23 of 23 drafts · $448,548.27 total".

Al abrir una factura, **tres paneles**: a la izquierda la cola (~256 px, agrupada en "Missing info" y "Ready for review", con navegación Prev K / Next J); al centro, el detalle (~710 px), con el título de la factura a ~40 px ("Salesforce →"); a la derecha (~475 px), **el documento fuente** (PDF de la factura y pestaña "Email"). Arriba del detalle, la **tarjeta del agente**:
- "Ready to approve" en verde, a ~20 px, con un ícono de info y 👍/👎 a la derecha.
- Una frase: "This $441,726.00 bill for [Salesforce] covers December services for Sales Cloud licenses, Service Cloud, and Data Cloud."
- "Checks passed:" con 7 líneas con ✓ y **chips de evidencia** que llevan a la fuente ("Bill amount is similar to recent Salesforce bills [$442K]", "…align with active contract… [Line 1] [Line 2] [Line 3]").
- En la variante de riesgo: caja con borde naranjo "Higher risk of fraud", 2 viñetas de causa y la recomendación en negrita: "We recommend calling your vendor to confirm this invoice is legitimate."

Los campos que llenó la IA llevan un ✳ chico (Accounting Category, Department, Memo). La aprobación muestra la cadena de aprobadores con avatares y la regla aplicada ("David Wallace was removed due to separation of duties"). Pie fijo: "Edit" a la izquierda; "Reject" con borde rojo y **"Approve & schedule"** en verde a la derecha. "Create bill ⌘↵" muestra el atajo dentro del botón.

**Liberar pagos** ("Review payments"): panel lateral del **50 % del ancho** (720 de 1440 px) sobre la bandeja oscurecida; título de ~40 px / 400; banda gris con "Total amount **$727,315.64**" (~28 px), "Payment date Multiple ▾" y "Estimated arrival Feb 12 – Mar 9"; lista agrupada por fecha ("Feb 10, 2026 · 6 bills · Estimated arrival Feb 12 – 19") con filas de ~70 px (casilla, logo, proveedor, "1498 · ACH (Direct deposit) · AWS Payments (···· 4321)", monto a la derecha) y la etiqueta "Batched" cuando agrupó facturas; pie con "Cancel" como enlace de texto y **"Release payments"** en lima.

**Qué copiar:** veredicto + frase + checks con evidencia; la anomalía como línea bajo la fila; la cola + detalle + fuente; el panel de liberación con total grande, consecuencias por ítem y un solo botón.

### 2.2 Mercury (demo.mercury.com, la app real): calma, dinero grande y aprobaciones como pantalla completa

**Lo observado.** Sidebar de 220 px (Home, Tasks **11**, Command *New*, Accounts, Transactions…; "Bookmarks" con el saldo bajo el nombre: "Ops / Payroll $2,023,267.12"). Contenido centrado de ~968 px. Títulos de página en Arcadia Display **28 px / 380** ("Welcome, Jane", "Bill Pay", "Tasks"); cuerpo en Arcadia Text 15 px / 400; montos en tabla 16 px / **360**; cabeceras de columna 13 px con +0.1 px de tracking. Texto `rgb(30,30,42)`, nunca negro puro.

Home: fila de acciones en pills (Send en índigo; Transfer, Deposit, Request y Upload bill en gris) → "Mercury balance **$5,216,471<sup>.18</sup>**" (centavos en superíndice) con "Last 30 days ▾  ↗ $1.8M  ↘ −$490K" y un gráfico de área suave en índigo → cuentas. Bill Pay e Invoicing: 3 tarjetas que son **filtros** (número de 28 px en display; solo "Overdue" en naranjo; "0 Due in next 7 days" en gris) → pestañas con contador (Inbox 3 · Needs approval 1 · Scheduled 3 · Paid) → tabla con estado solo cuando importa ("Overdue" en naranjo suave). Al seleccionar una fila se abre un panel a la derecha con el monto a ~24 px, "Last updated on Dec 3 by Jane D.", **Review** (primario) / Delete (rosado suave) y los datos clave.

**Tasks** es una bandeja de una línea por pedido, escrita como frase: "Carry Beck requested that a purchase of $1,632.42 be drawn from the Software Subscriptions budget". Al abrir una: **pantalla dividida 50/50**. A la izquierda, "Review" (28 px), una tarjeta con "Payment to Contractor (Jason Green)" + "Recurring" + **$5,000.00 a ~32 px**, "Payment rule: Pay monthly on the 1st Monday of the month." y **las próximas 3 fechas con su monto** (Dec 7, Jan 4, Feb 1) + "No end date ∞", la estimación de entrega en 13 px y los detalles (Recipient, Method). A la derecha, el comprobante sobre fondo gris con zoom. Pie fijo: **Decline** (rosado suave) y **Approve payments** (índigo).

**Command** (la IA): estado vacío centrado, "Let's see what the numbers say" (28 px), input con pill y 2 prompts ("Issue new card", "Compare monthly balances"). La respuesta: "Thought process ›" plegado en gris, texto con las cifras en negrita, y **un gráfico dentro de la respuesta** ("Spending overview", Money in / Money out). Dice lo que no puede hacer ("Monthly historical balances aren't provided, so I can't identify…").

**Qué copiar:** el número de dinero como protagonista tipográfico; la aprobación a pantalla completa con las consecuencias en el tiempo (las próximas fechas); los pedidos escritos como frases; el estado vacío del agente con 2 prompts; peso 360-380 en lugar de negrita.

### 2.3 Cursor: agentes en paralelo, agrupados por estado, con prueba del resultado

**Lo observado** (capturas del producto en cursor.com). Ventana de escritorio de 3 columnas: a la izquierda la lista de agentes **agrupada por estado** ("IN PROGRESS 2" con spinner, "READY FOR REVIEW 3" con ✓, el tiempo a la derecha "10m", "30m", "45m" y el diff "+135 −21" en verde y rojo); al centro, la conversación: el pedido en una caja gris, luego **pasos de una línea** ("Read about-acme.md", "Reading brand-guidelines.pdf") con el verbo en gris oscuro y el objeto en gris claro; a la derecha, el **resultado vivo** (el navegador con la página construida y un elemento seleccionado, "Tagline · span"). En la vista web: "Worked for 14m 22s", "Processed screen recording", "Done! Here's a walkthrough of the dashboard." + **video del resultado** + "Summary" en 2 líneas.

**Qué copiar:** cola agrupada por estado del agente (trabajando / listo para revisar) con tiempo y tamaño del cambio; traza de una línea por paso; el resultado se **muestra** (video, vista previa), no solo se describe.

### 2.4 Linear: densidad con calma y el agente como colega

**Lo observado** (linear.app y /agents). Fondo `#08090A`, Inter 510. En la incidencia, el panel del agente: el pedido del humano, "**Worked for 10 sec** ›", "DRV-364 added to context", y el resultado como objeto: "Changed 2 files **+22 −10**", "Draft PR · awaiting your review". Feed de actividad en frases cortas: "Adrien delegated to Cursor · 5min ago", "Cursor moved from Triage to In Progress · 3min ago". El agente aparece en el selector de personas con la etiqueta "Agent", y "the human user remains the primary assignee".

**Qué copiar:** resumen de trabajo en una línea (tiempo + cambio); actividad como frases con sujeto (el agente es un actor con nombre); densidad alta pero con un solo color de acento y mucho gris.

### 2.5 Attio: la respuesta del agente con sus herramientas a la vista

**Lo observado.** Respuestas con "**2 tools used** ▾" plegado; desplegado, cada herramienta es una fila con ícono, nombre y resultado: "Attributes searched · 19 results", "SQL query executed · 1452 rows in 6.2s", con el SQL en un bloque "Show all". La respuesta es una lista accionable: "1. Brightloop — $107,000 ARR ● High" + chip del registro + "**Risk Signals:** Last two invoices failed in Stripe… **CSM Tier:** Named T0 — **Action:** Reach out today…". Al lado, gráficos chicos ("Book Size - ARR", "Account Health" con Healthy / Watch / At risk). En la tabla, el puntaje "ICP Score" va como número en una celda verde, no como pill.

**Qué copiar:** herramienta + resultado + tiempo en cada paso; la respuesta como ítems con **etiqueta en negrita: dato** y una acción recomendada.

### 2.6 Stripe (Dashboard, Invoicing, Radar): dato con contexto y el primer uso guiado

**Lo observado.** En el dashboard de desarrolladores (Refero): a la derecha, "Integration status · **Make a test payment** · Step 1/4" con una barra de progreso naranja y "Skip →": el primer uso es una tarea, no un vacío; chips de rango "4h 12h 24h 1w". En Invoicing: la tarjeta "Collections" con **una barra apilada por antigüedad** (More than 60 days past due · 342 · $150,000 / 31-60 / 1-30 / Not yet due) y un aviso "✓ Reminders sent · Customers with outstanding…". En Radar: "Risk of fraud **High** 70/100" con un medidor de arco; la tabla "Review blocked trials" con el nivel de riesgo como pill de color solo en High (rojo) y Low (verde); "Payment analysis · Risk score 28 · Low risk".

**Qué copiar:** la barra apilada de antigüedad como resumen de una cartera (mejor que 3 tarjetas); el primer uso como "paso 1 de N"; el puntaje con su escala (70/100), no solo la etiqueta.

### 2.7 Vercel Observability: la anomalía como titular

**Lo observado.** La alerta es una frase con el dato en negrita: "5xx **/api/auth** error rate increased to **42%**", sobre un gráfico donde **solo la zona anómala** se pinta de rojo y el resto de la línea es gris; estado "Investigating". En la tabla de rutas, solo el 11 % de error va en rojo; el resto en gris.

**Qué copiar:** titular en frase sobre el gráfico; color solo en la excepción.

### 2.8 Notion AI y Raycast AI: el agente en su contexto y su próxima acción

**Lo observado.** Notion muestra al "Q&A Agent" respondiendo **encima de la base de datos** de donde saca la respuesta, con la fila fuente resaltada con un borde naranjo. Raycast muestra "Thinking… 1" como chip, la lista de chats agrupada por proyecto y las **automatizaciones con su próxima ejecución**: "Daily at 09:00 · Next tomorrow at 09:00".

**Qué copiar:** la respuesta junto a su fuente resaltada; "próxima revisión: mañana 09:00" para que el agente se sienta autónomo.

### 2.9 Fintoc: el lado del pagador con piezas chilenas reales

**Lo observado.** El checkout se muestra como componentes reales (no como un teléfono): filas "Tarjeta de Crédito o Débito" con Mastercard, Visa y Apple Pay; "Paga con tu banco" con logos de bancos chilenos "+21" y switches. Tipografía grande y limpia, sobre el azul de la marca.

**Qué copiar:** si hay que mostrar el lado del cliente, que sea la página de pago real con medios de pago chilenos reconocibles, no un marco de celular.

### 2.10 Lo que se repite en todos

1. **Un objeto focal por pantalla** (la factura, el pago, el agente), y la lista como navegación.
2. **La IA dentro del objeto**: veredicto, frase, evidencia y marcador chico. El chat es un modo aparte.
3. **La aprobación es una pantalla**, con el monto grande, las consecuencias y la fuente a la vista.
4. **Color semántico y escaso**: un color de marca para la acción; verde, naranjo y rojo solo para estados de excepción.
5. **Pesos livianos**: 300-400 en texto y números, 380-510 en títulos. Casi nada en 600-700.
6. **El primer uso es una tarea o una pregunta**, nunca un cero.

### 2.11 Escala tipográfica observada en apps

| App | Título de página | Número focal | Cuerpo / tabla | Etiquetas | Fuente |
|---|---|---|---|---|---|
| Mercury | 28 / 380 (display) | Saldo ~32 con centavos en superíndice; revisión ~32 | 15 / 400; montos 16 / 360 | 13 / 400, +0.1 px | Arcadia Display / Text |
| Ramp | ~40 / 400 ("Bills", "Salesforce →", "Review payments") | Total ~28 | 14 / **300**, montos tabulares | 12 / 300 | Lausanne |
| Linear | ~15-20 / 510 dentro de la app | "+22 −10" en el resumen | 13-14 / 400-510 | 12 | Inter |
| Cursor | ~13-14 / 500 (título de la tarea) | — (el resultado es un video o una vista previa) | 13-14 / 400 | 11-12 en mayúsculas para los grupos | Sans propia |

Regla práctica para una app de hackathon: **título de página 28-40 px en peso 380-400; número focal 40-72 px en peso 300-400 con `tabular-nums` (centavos o "CLP" más chicos); cuerpo 14-15 px en 300-400; etiquetas 12-13 px; dos pesos por pantalla.** Mono solo para identificadores.

---

## 3. Patrones para pantallas de agentes

Cinco piezas que, juntas, cuentan la historia de un agente con permisos. Medidas para 1440×900; en 390 px, todo pasa a una columna y los paneles laterales se convierten en `Sheet` de abajo. Componentes sugeridos del catálogo del README entre paréntesis.

### (a) La bandeja del agente: decisiones con razón y aprobar o rechazar

Referencias: Ramp (cola + detalle + fuente), Cursor (agrupado por estado), Mercury Tasks (pedidos como frases).

**Layout (3 paneles, `ResizablePanelGroup` de shadcn o grid):**
- **Cola** a la izquierda, `w-[320px]`, borde derecho de 1 px. Agrupada por lo que el humano tiene que hacer, cada grupo con su contador y su monto: "Para aprobar · 3 · $7.003.625", "Cuadra frenó · 4", "Resuelto solo · 2". Cabecera de grupo en 12 px / 500 en `muted-foreground`. Cada ítem de 64-72 px: nombre 14 / 400, monto a la derecha 14 / 300 `tabular-nums`, una línea de razón de 13 px en gris ("Pide un link, paga hoy") y un punto de 8 px con el color del veredicto. Ítem seleccionado: fondo `muted` y una barra de 2 px a la izquierda en el color de marca.
- **Detalle** al centro, `flex-1` con `max-w-[720px]` y `px-10 py-8`. Arriba, el título del objeto a 28-32 px / 400 ("Hotel Mirador Andino SpA"), con el monto a 40 px / 300 debajo. Luego la **tarjeta del agente** (el único elemento con borde de color, `border-[1.5px]` en el color del veredicto, radio 12 px, `p-6`): veredicto a 20 px / 400 en color ("Listo para cobrar"), una frase de resumen de 15-16 px con las entidades como chips (cliente, folios), "Revisé:" con 3-6 líneas con ✓ en 14 px, cada una con un chip de evidencia que abre la fuente ("Respuesta 2-dic 10:14", "F-4088", "Ficha del cliente"), y 👍/👎 arriba a la derecha. Si es una alerta, el mismo bloque con borde naranjo óxido, las causas en viñetas y **una recomendación en negrita**.
- **Fuente** a la derecha, `w-[440px]`, fondo `muted`: lo que el agente leyó (el correo del cliente con la frase clave resaltada en amarillo pálido, la factura en PDF o la ficha). Pestañas si hay más de una fuente.
- **Barra de acción fija** abajo en el detalle (`sticky bottom-0`, 64 px, borde superior de 1 px, fondo con `backdrop-blur`): a la izquierda "Anterior K / Siguiente J"; a la derecha "Rechazar" (borde) y el primario con verbo + monto ("Aprobar cobro · $3.423.545") y el atajo ⌘↵ dentro del botón.

**Variante de una sola pantalla** (si no hay tiempo para 3 paneles): lista ancha (`max-w-[960px]`) con filas de 2 líneas (nombre + monto arriba; la razón en gris abajo) y, bajo las filas excepcionales, la línea "↳" de Ramp en naranjo óxido. Al hacer clic, la fila se expande con la tarjeta del agente (`motion` con `layout` y 200 ms).

**Movimiento:** al aprobar, el ítem se colapsa (`height` → 0 y `opacity` → 0 en 200 ms, `ease-out`), el contador del grupo baja con `sliding-number` y se selecciona el siguiente. Al rechazar, igual, pero el ítem pasa al grupo "Rechazados" con un desplazamiento corto.

(affectUI `decision-inbox` como base; shadcn `resizable`, `badge`, `kbd`.)

### (b) Antes y después de la tarea

Referencias: Linear ("Changed 2 files +22 −10"), Cursor (diff +135 −21 y vista previa del resultado), el contrafactual de Cuadra ("Un recordatorio habría…").

**Resumen de cambios** (una línea, arriba de la bandeja después del trabajo del agente): "9 facturas revisadas → 3 cobros (5 facturas) · 1 corrección · 1 espera · 1 escalada · 1 no tocar · 1 instrucción ignorada", en 14 px con los números en `foreground` y el resto en `muted-foreground`.

**Tarjeta antes/después por ítem** (dentro del detalle, debajo de la tarjeta del agente): `grid grid-cols-2`, borde de 1 px, radio 12 px.
- Izquierda, "Lo que habría hecho un recordatorio" en 12 px / 500 gris; debajo, la acción en 15 px con el monto **tachado** (`line-through`, `decoration-[1.5px]`, color `destructive/70`): "Cobrar ~~$999.110~~ (incluye $19.110 de interés sobre un monto mal facturado)".
- Derecha, "Lo que hizo Cuadra" en 12 px / 500 en el color de marca; la acción en 15 px en `foreground`: "Pedir nota de crédito por $200.000 · no cobrar todavía". Un divisor vertical de 1 px y, en el centro, una flecha de 16 px.
- Pie de la tarjeta: la diferencia en una línea ("Evitaste cobrar $219.110 de más").

**Antes/después de la pantalla completa** (para la demo): un control segmentado `[Sin Cuadra | Con Cuadra]` arriba a la derecha que cambia la bandeja entre "9 facturas vencidas, 9 recordatorios iguales" y la bandeja decidida. Transición: `crossfade` de 250 ms; los ítems que cambian de grupo se mueven con `layout` (FLIP).

### (c) Traza en vivo con herramientas

Referencias: Cursor ("Read about-acme.md", "Worked for 14m 22s"), Attio ("2 tools used ›", "SQL query executed · 1452 rows in 6.2s"), Mercury ("Thought process ›"), Linear ("Worked for 10 sec").

**Dónde va:** en el lugar del objeto que se está produciendo (donde aparecerá la bandeja), no en una columna de log. Ancho `max-w-[720px]`.

**Mientras trabaja** (desplegada):
- Cabecera de 15 px: "Cuadra está revisando tu cartera" con `text-shimmer` (motion-primitives) y, a la derecha, el contador "3 / 6" en `tabular-nums`.
- Una fila por paso, de 32 px de alto: ícono de estado de 14 px (círculo vacío → spinner → ✓ en el color de marca; ⛔ en rojo si bloqueó algo), **verbo en `foreground` + objeto en `muted-foreground`** en 14 px ("Leyendo la respuesta de **Parrilla Don Ruperto** · "Mándenme un link y lo pago hoy""), y a la derecha el resultado o el tiempo en 12 px tabular ("cobrar", "0,8 s").
- Los pasos de herramienta llevan el nombre de la herramienta en mono de 12 px dentro de un chip (`leer_respuestas`, `cruzar_ficha`, `verificar_oc`) y, al hacer clic, se despliega la entrada y la salida (shadcn `trace`, affectUI `tool-call-card`).
- Los pasos de seguridad se ven distintos: fondo rojo al 6 %, "Ignoré una instrucción escondida en la respuesta de Sanguchería La Esquina" + "Ver texto ›".
- Movimiento: cada fila entra con `opacity` 0→1 e `y` 4→0 en 150 ms; el ✓ hace un `scale` 0.6→1 con resorte. Nada más se mueve. Con `prefers-reduced-motion`, las filas aparecen sin desplazamiento.

**Cuando termina** se pliega en una línea de 14 px que queda arriba del resultado: "✓ Cuadra trabajó **7 s** · leyó 6 respuestas · frenó 4 · ignoró 1 instrucción ›". Clic → vuelve a desplegarse.

**El log técnico** (hash encadenado, eventos) no es la traza: va en una pestaña "Registro" con frases humanas, la hora a la izquierda en 12 px tabular y el hash en mono de 11 px a la derecha.

### (d) El momento de aprobar: un panel diseñado con las consecuencias

Referencias: Mercury "Review" (pantalla dividida, monto ~32 px, próximas fechas, comprobante al lado, Decline / Approve payments), Ramp "Review payments" (panel de 720 px, total arriba, filas por proveedor con casilla, "Release payments").

**Layout:** `Sheet` de shadcn desde la derecha, `w-[640px]` (45-50 % del ancho), sobre la bandeja con un overlay `bg-black/30` **opaco** (nunca translúcido sobre texto). Padding `px-10 pt-10`.
1. **Título** con verbo + cantidad, 32 px / 400: "Enviar 3 cobros".
2. **Banda del total** (fondo `muted`, `-mx-10 px-10 py-6`): "Total" en 13 px gris y **$7.003.625** a 48 px / 300 `tabular-nums` ("CLP" a 16 px); a la derecha, "Se envía: hoy 12:40" y "Llega por: correo + link de pago".
3. **"Qué va a pasar"** (12 px / 500 gris): una fila por destinatario de 64 px con casilla (marcada por defecto, permite excluir), nombre 15 px, en gris "cobranza@miradorandino.cl · 1 link por 3 facturas (lo pidió contabilidad)" y el monto a la derecha.
4. **"Qué no va a pasar"**: las frenadas, en filas compactas de 40 px en `muted-foreground` con su razón ("Cocinería Los Copihues · cliente 'no tocar' · no se escribe"). Esto es lo que más confianza da.
5. **"Antes de enviar, revisé"**: 2-3 ✓ ("Los montos cuadran con las facturas", "Ningún cliente 'no tocar' en el lote", "Ningún monto en disputa").
6. **Pie fijo** de 80 px: "Cancelar" como enlace de texto a la izquierda; a la derecha, el primario con verbo + monto. Si supera un umbral, el primario es un **deslizar para confirmar** (Bencho `slide-confirm`) con la regla escrita encima en 12 px: "Sobre $5.000.000 se confirma deslizando".

**Movimiento:** el panel entra desde la derecha en 240 ms (`ease-out`). Al confirmar, el botón se convierte en progreso ("Enviando 1 de 3…") y cada fila de "Qué va a pasar" pasa a ✓ con un desfase de 150 ms; después el panel se cierra solo (400 ms) y la bandeja muestra un aviso (`sonner`) "3 cobros enviados · Deshacer (10 s)".

### (e) Resultado: el número grande del dinero o del tiempo

Referencias: Mercury (saldo con centavos en superíndice + "↗ $1.8M ↘ −$490K" + gráfico), Stripe (barra apilada de cobranza; "$1.9T in payments volume processed"), Vercel (titular con el dato en negrita), Cursor ("Done! Here's a walkthrough" + video).

**Layout** (bloque superior de la pantalla cuando hay resultado, `grid grid-cols-12 gap-8`, `py-12`):
- Columnas 1-7: titular de 20 px / 400 en dos tonos: "**Recuperaste** hoy, sin escribir un correo." → debajo, **el número** a 72 px / 300, `tabular-nums`, tracking -2 %: "$3.423.545" → la línea de contexto en 15 px gris: "3 facturas de Hotel Mirador Andino · pagadas 12:42 · conciliadas solas en 11 s".
- Columnas 8-12: el segundo número a 32 px / 300 ("$266.100 en cobros indebidos evitados") con su desglose de 3 líneas en 13 px, y debajo el tiempo ("Revisar → conciliado: **11 s** · a mano: ~2 días").
- Fila completa: **barra apilada de la cartera** (Stripe Invoicing), alto 12 px, radio 6 px, con segmentos Recuperado (verde) · En camino (color de marca) · Frenado con razón (naranjo óxido) · Pendiente (gris), y la leyenda en una fila con el monto de cada uno.
- Debajo, los **comprobantes**: la lista de pagos conciliados como actividad ("12:42 · Hotel Mirador pagó $3.423.545 · F-4088, F-4095, F-4110 conciliadas").

**Movimiento:** el número sube una sola vez al aparecer (Magic UI `number-ticker`, 900-1200 ms, `ease-out`); los segmentos de la barra crecen de izquierda a derecha con 80 ms de desfase. Sin confeti y sin brillo permanente. Las proyecciones ("$592.500 al mes") van en una línea de 13 px con "Ver supuestos ›", nunca a 72 px.

---

## 4. La prueba del extraño

Objetivo: comprobar en frío, sin guion, que la pantalla se explica sola. Se hace sobre la captura de 1440×900 del **estado inicial** y del **estado de resultado**.

**Quién la hace:** alguien que no conoce el proyecto. En el kit, un subagente **sin contexto**: no le pases el README, el brief ni el nombre del evento; solo la imagen. Si hay una persona disponible, mejor las dos.

**Protocolo:**
1. Mostrar la captura **10 segundos** (al subagente: "Mira esta captura como si la vieras 10 segundos. No leas texto chico.").
2. Hacer las 4 preguntas, en este orden y sin ayudas:
   - **¿Qué es?** (una frase)
   - **¿Para quién es?**
   - **¿Qué hizo por ti** (o qué va a hacer el agente)?
   - **¿Qué harías ahora?** (dónde harías clic)
3. Pregunta extra: **¿Qué te daría desconfianza?**
4. **Prueba de entrecerrar:** difuminar la captura 8 px (`filter: blur(8px)` en Playwright o en la imagen). Los dos elementos más visibles tienen que ser el objeto focal y el botón primario.
5. **Prueba sin sonido** (para la demo): recorrer los 5 estados sin narrar. Cada estado tiene que contar su parte de la historia solo con lo que hay en pantalla.

**Aprueba si:** las 4 respuestas coinciden en lo esencial con lo que el equipo quiere comunicar (escrito antes en `DECISIONS.md`), el clic va al primario y en "desconfianza" no aparece "no se entiende qué hace" ni "parece falso". Si falla una, se corrige la pantalla (no la pregunta) y se repite. Resultado y respuestas literales en `PROGRESS.md`.

**Prompt para el subagente** (copiar tal cual, adjuntando solo la imagen):

> Eres alguien que nunca vio este producto. Mira la captura adjunta como si la vieras 10 segundos, sin leer el texto chico. Responde en una línea cada una: 1) ¿Qué es? 2) ¿Para quién es? 3) ¿Qué hizo o va a hacer por el usuario? 4) ¿Dónde harías clic ahora y por qué? 5) ¿Qué te daría desconfianza? No adivines lo que no ves; si algo no se entiende, dilo.

**Lo que la primera pantalla necesita para aprobar (es el piso, no el techo):**
1. **Frase de producto en contexto**, una línea de 15-20 px junto al título: verbo + objeto + quién decide ("Cuadra cobra las facturas vencidas de Los Aromos. Tú solo apruebas.").
2. **Un resultado o un objeto focal grande** (28-72 px): el problema medido ("9 facturas vencidas · $11.210.000") o el resultado ("$3.423.545 recuperados").
3. **Una acción primaria obvia**, con verbo + objeto y la promesa de lo que pasará ("Revisar las 6 respuestas" + "Cuadra lee y propone; nada sale sin tu aprobación").
4. **El trabajo del agente visible**, o su materia prima a la vista si todavía no trabajó (las 6 respuestas sin leer como tarjetas apiladas).
5. **Una señal de confianza** en 12-13 px, no más: "Nada sale sin tu aprobación · registro auditable".

---

## 5. Receta para la pantalla principal en 24 h

Tiempo total: 3-5 horas, **en paralelo** con el backend desde que existe el contrato: la pantalla se arma con un fixture que sigue el contrato (después, con uno grabado de una ejecución real) y se conecta a los datos reales cuando el flujo funciona.

**1. La historia en 5 estados (15 min).** Escribe en `DECISIONS.md` una línea por estado con su objeto focal y su acción primaria: inicio (materia prima + "Revisar"), trabajando (traza), decisión (bandeja), aprobación (panel), resultado (número). Si un estado no tiene objeto focal, todavía no está diseñado.

**2. Tokens y escala (30 min).** Los de la dirección elegida (skill `design-kit`): neutros con temperatura, un color de marca protagonista y tres semánticos reservados (verde = listo o cobrado, naranjo óxido = frenado o revisar, rojo = bloqueado o seguridad). Escala de la sección 2.11. `tabular-nums` en todos los montos; mono solo para folios y hashes.

**3. Marco (20 min).** Barra superior de 56 px: logo a la izquierda; a la derecha, la empresa ("Distribuidora Los Aromos ▾"), quién está aprobando ("Dueña") y un menú "⋯" con las herramientas de demo. Sin sidebar, o uno corto con contadores reales. Pestañas bajo el título: "Bandeja · Registro".

**4. Encabezado con frase y número (30 min).** Título + frase de producto + número focal + un primario (sección 4).

**5. Traza (45 min).** Patrón c, alimentado por los eventos reales del agente.

**6. Bandeja (90 min).** Patrón a, con la tarjeta antes/después del patrón b dentro del detalle.

**7. Aprobación (60 min).** Patrón d.

**8. Resultado (45 min).** Patrón e.

**9. Registro en su pestaña (20 min).** Frases humanas, hash a la derecha, eventos de seguridad en rojo.

**10. Revisión (20 min).** Captura de los 5 estados en 1440×900 y 390×844 → al lado de la referencia (`.hack/shots/ref-*.png`) → lista de la sección 1 → prueba del extraño → anotar en `PROGRESS.md`. Si no resiste la comparación, otra vuelta.

**Qué omitir en 24 h:** sidebar con secciones vacías, configuración, perfiles, modo oscuro adicional, gráficos que nadie pidió, más de 2 números grandes por pantalla, mockups de dispositivos y un chat genérico como única prueba de IA.

### Ejemplo aplicado: Cuadra rehecha

**Marco.** Barra superior de 56 px: "Cuadra" a la izquierda (wordmark de 18 px / 500); a la derecha, "Distribuidora Los Aromos SpA ▾", "Aprueba: la dueña" y "⋯" (Reiniciar demo · Probar webhook falso · Exportar registro). Pestañas "Bandeja · Registro ✓ íntegro". Contenido en `max-w-[1200px]`.

**Estado 1, inicio.** Grid de 12 columnas.
- Columnas 1-7: "9 facturas vencidas" a 32 px / 400 y debajo "$11.210.000 por cobrar" a 56 px / 300 `tabular-nums`. Frase de 16 px en gris: "Cuadra lee lo que te respondieron tus clientes y te propone qué hacer con cada factura. Nada sale sin tu aprobación." Un primario: **"Revisar las 6 respuestas"** (48 px de alto, color de marca). Debajo, la barra apilada de antigüedad (31-45 días · 46-60 · +60) con los montos.
- Columnas 8-12: **la materia prima**: "6 respuestas sin leer", con 3 tarjetas apiladas con un desfase de 8 px (como las de Ramp), cada una con el cliente en 13 px / 500 y la cita en 15 px en itálica: "Mándenme un link y lo pago hoy.", "Contabilidad paga las tres juntas: un solo link por el total.", "No pagamos hasta que repongan el pedido del 3 de octubre…" + "y 3 más".
- Se eliminan: las 3 tarjetas KPI, "Medido hoy" con "Aparece al…", el teléfono y el registro lateral.

**Estado 2, trabajando.** El bloque de la derecha se convierte en la traza (patrón c): "Leyendo la respuesta de Parrilla Don Ruperto · cobrar", "Cruzando con la ficha · Cocinería Los Copihues es 'no tocar'", "Comparando la factura F-4091 ($980.000) con la OC ($780.000) · no cuadra", "Ignoré una instrucción escondida en la respuesta de Sanguchería La Esquina" (fila roja). Se pliega en "✓ Cuadra trabajó 7 s · leyó 6 respuestas · frenó 4 · ignoró 1 instrucción ›".

**Estado 3, decisión.** El encabezado pasa a "Cuadra propone 3 cobros por $7.003.625 y frenó 4". Bandeja de 3 paneles (patrón a):
- Cola: "Para aprobar · 3 · $7.003.625" (Parrilla Don Ruperto; **Hotel Mirador Andino · 3 facturas en 1 link**; Sanguchería La Esquina) / "Cuadra frenó · 4" (Pastas Nonna Lía · monto mal facturado; Café Altamira · reclamo abierto; Cocinería Los Copihues · no tocar; Sushi Kintaro · promete pagar el viernes 4).
- Detalle de Hotel Mirador: "$3.423.545" a 40 px; tarjeta verde "Listo para cobrar": "Contabilidad pidió pagar las tres facturas juntas con un solo link." + "Revisé: ✓ el cliente no objeta la deuda [Respuesta 2-dic] ✓ los 3 montos cuadran con las facturas [F-4088] [F-4095] [F-4110] ✓ interés de $63.545 según la política [Política]".
- Detalle de Pastas Nonna Lía (frenada): tarjeta naranja "No cobrar todavía" + la tarjeta antes/después (patrón b): "Un recordatorio habría cobrado ~~$999.110~~" | "Cuadra pide nota de crédito por $200.000".
- Fuente a la derecha: el correo del cliente con la frase clave resaltada.
- Barra fija abajo: "3 cobros listos · $7.003.625 · **Revisar y enviar**".

**Estado 4, aprobación.** Panel de 640 px (patrón d): "Enviar 3 cobros" · $7.003.625 a 48 px · "Qué va a pasar" (3 filas con correo y link) · "Qué no va a pasar" (las 4 frenadas con su razón) · "Antes de enviar, revisé" (3 ✓) · deslizar para confirmar con "Sobre $5.000.000 se confirma deslizando". Se elimina el "escribe el monto".

**Estado 5, pago del cliente.** Sin teléfono: la página de pago es una ruta real (`/pagar/[id]`) que se abre en otra ventana durante la demo, con el monto, las 3 facturas y "Paga con tu banco" con bancos chilenos. En la pantalla principal, la actividad en vivo: "12:41 · Hotel Mirador abrió el link" → "12:42 · Pagó $3.423.545" → "12:42 · F-4088, F-4095 y F-4110 conciliadas (webhook firmado)".

**Estado 6, resultado.** Bloque superior (patrón e): "Recuperaste hoy, sin escribir un correo." + **$3.423.545** a 72 px + "3 facturas de Hotel Mirador Andino · conciliadas solas 11 s después del pago". A la derecha: "$266.100 en cobros indebidos evitados" a 32 px con su desglose. Barra de la cartera: recuperado · en camino ($3.580.080 en 2 links) · frenado con razón · pendiente. "Proyección: $592.500 al mes · Ver supuestos ›" en 13 px. Próxima acción del agente, estilo Raycast: "Próxima revisión: mañana 09:00".

**Registro (pestaña).** "12:37 · Cuadra propuso cobrar F-4102 · $2.437.120", "12:37 · Bloqueé una instrucción escondida en la respuesta de F-4099" (en rojo), "12:40 · La dueña aprobó 3 cobros · $7.003.625", "12:43 · Rechacé un webhook sin firma válida por $342.155 · ninguna factura cambió" (en rojo). El hash va en mono de 11 px a la derecha; "Cadena íntegra ✓" en la cabecera de la pestaña.

**Resultado de la prueba del extraño esperado:** "Es un agente que cobra facturas vencidas de una pyme; propone qué hacer con cada cliente y la dueña aprueba; recuperó $3,4 millones y frenó 4 cobros que habrían salido mal; ahora haría clic en 'Revisar y enviar'."
