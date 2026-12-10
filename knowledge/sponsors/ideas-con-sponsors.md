# Ideas de producto con sponsors

Cada idea combina un track con 1-2 sponsors y, cuando ayuda, datos públicos de `knowledge/gobierno-cl/`. Pensadas para **una persona en 24 h**: un flujo principal que funcione de punta a punta, no una plataforma.

Criterio: los jurados de sponsor premian que su producto sea **imprescindible** en la demo, no un logo. Los jurados de track premian un problema real chileno, que el agente **haga** algo (no solo responda) y una demo en vivo sin trucos.

## Resumen

| # | Idea | Track | Sponsors | Riesgo 24 h | Premios a los que apunta |
|---|---|---|---|---|---|
| 1 | Fono Estado: trámites por voz que actúan | Agent-ready gov | ElevenLabs + Croma (+ Firecrawl) | Medio | Track gov, Mejor uso de ElevenLabs, Croma |
| 2 | Payku MCP + checkout conversacional | Payku / Agent infra | Payku + ElevenLabs | Bajo-medio | Track Payku, Agent infra, ElevenLabs |
| 3 | Gov2MCP: cualquier sitio público → servidor MCP | Agent infra + gov | Firecrawl + Croma | Medio-alto | Ambos tracks, Firecrawl |
| 4 | Licitador pyme: radar y bases de Mercado Público | Agent-ready gov | Firecrawl + Croma (+ Payku) | Medio | Track gov, Firecrawl, Croma |
| 5 | Mi RR.HH. por voz para trabajadores de terreno | Agent-ready gov (DT) | Buk + ElevenLabs | Medio (sin key de Buk) | Buk, ElevenLabs |
| 6 | Pago de turnos con aprobación por voz | Payku | Payku + Buk | Medio | Track Payku, Buk |
| 7 | Copiloto de obra: permisos, avalúo y costo en UF | Agent-ready gov | CChC + Croma (+ Firecrawl) | Medio | CChC, track gov |
| 8 | Trueque Arena: evals de agentes en conocimiento chileno | Agent infra | CENIA + Croma | Bajo | Agent infra, CENIA |
| 9 | Guardrails de dinero para agentes | Agent infra / Payku | Payku + Wallbit | Medio | Agent infra, Payku |
| 10 | Ventanilla en mapuzugun | Agent-ready gov | CENIA + ElevenLabs | Alto | ElevenLabs, CENIA |

---

## 1. Fono Estado: trámites por voz que actúan

- **Qué es:** un número/WhatsApp/web donde una persona (adulto mayor, baja alfabetización digital, alguien sin ClaveÚnica a mano) pregunta por voz en chileno: "¿me corresponde la PGU?", "me llegó una multa del TAG, ¿qué hago?". El agente busca la ficha del trámite, cita la ley vigente y le arma los pasos; con client tools muestra una tarjeta con requisitos y la fuente.
- **Piezas:** ElevenAgents (voz chilena diseñada, webhook tools) + Croma (`leychile`, `contraloria-cl`, `dt-cl`, `suseso`) + Firecrawl (fichas de ChileAtiende con JSON schema, ver `gobierno-cl/otros.md`) + mindicador (montos en UF/CLP).
- **Momento wow:** un jurado llama desde su teléfono, habla con modismos, y en la pantalla aparecen en vivo la transcripción, cada tool call y la cita exacta a la ley. Cierra con "le mando los pasos por WhatsApp".
- **Por qué puntúa:** la voz es imprescindible para el usuario objetivo (criterio clave de ElevenLabs), usa datos públicos reales con citas (gov) y Croma como columna vertebral. Encaja con tu experiencia de voz en tiempo real.
- **Recorte para 24 h:** 3 trámites muy bien hechos (PGU, licencia médica, multa/TAG), no 300.

## 2. Payku MCP + checkout conversacional

- **Qué es:** el primer **servidor MCP de Payku** (no existe hoy), open source, con tools `crear_link_pago`, `estado_pago`, `anular`, `payout`, `conciliar`, más guardrails: tope por monto, idempotencia por `order`, aprobación humana sobre un umbral y log auditable. Demo encima: un agente de voz de una pyme (ej. pastelería que vende por WhatsApp) toma el pedido, cobra y confirma.
- **Piezas:** Payku sandbox (`des.payku.cl`, tarjetas de prueba), MCP en TypeScript desplegado en Vercel, ElevenLabs conectado al MCP (o a webhook tools), webhook `urlnotify`.
- **Momento wow:** "son 18.500, te mandé el link" → el jurado paga con la VISA de prueba en su celular → en 2 segundos el agente dice "listo, pago recibido, tu pedido sale a las 5". Luego muestra que con la MASTERCARD de prueba (rechazada) el agente reacciona bien.
- **Por qué puntúa:** es exactamente "pagos agénticos" (tema probable del track Payku), es infraestructura reutilizable por todos los demás equipos (track infra) y el flujo de pago cerrado en vivo es raro de ver en un hackathon.
- **Plan B:** si el track Payku se anuncia con otro foco, el MCP sigue sirviendo como pieza de cualquier idea.

## 3. Gov2MCP: cualquier sitio público → servidor MCP tipado

- **Qué es:** pegas la URL de un sitio del Estado sin API (municipio, servicio, superintendencia). Gov2MCP hace `map` + `crawl` con Firecrawl, infiere entidades con JSON schema, genera un servidor MCP con caché y `as_of`, y lo publica en un registro. Croma cubre lo que ya tiene API (leyes, dictámenes).
- **Momento wow:** en vivo, URL de una municipalidad → en 2-3 minutos aparece un MCP con tools tipadas → un agente (Claude o uno de ElevenLabs) lo usa para responder algo que ayer era imposible para un agente.
- **Por qué puntúa:** es la definición literal de "agent-ready government" hecha infraestructura. Alto impacto, pero el generador genérico es arriesgado: limita a 2-3 tipos de página (fichas de trámite, listados de noticias/licitaciones).

## 4. Licitador pyme

- **Qué es:** agente para pymes proveedoras del Estado: "avísame de licitaciones de aseo en la RM bajo 500 UTM", lee las bases en PDF, extrae requisitos, garantías y plazos, revisa si el comprador o la competencia tienen sanciones o dictámenes relevantes, y arma un checklist de postulación.
- **Piezas:** Mercado Público (API o OCDS, ver `gobierno-cl/mercado-publico.md`), Firecrawl `parse`/scrape de PDFs de bases y `monitor` con webhook, Croma (`cmf/sanctions-search`, `contraloria-cl`), Payku para cobrar la suscripción del servicio (opcional).
- **Momento wow:** subir una licitación real y obtener en 20 segundos el checklist con citas a la página del PDF.
- **Por qué puntúa:** problema de negocio claro y medible (horas ahorradas por postulación). Diferénciate de **Licitabot de CENIA** (que ayuda al comprador municipal a redactar bases): tú ayudas al proveedor a postular.

## 5. Mi RR.HH. por voz para trabajadores de terreno

- **Qué es:** un trabajador de faena, retail o agrícola, sin computador, llama o manda audio: "¿cuántos días de vacaciones me quedan?", "¿por qué me descontaron esto?". El agente consulta Buk, explica la liquidación y crea la solicitud de vacaciones; cuando hay duda legal cita dictámenes de la Dirección del Trabajo.
- **Piezas:** Buk (`/employees/{rut}/vacations_available`, `POST /vacations`, `/payroll_detail/month`), ElevenLabs (agente de voz), Croma `dt-cl/pronouncements-search`. Sin key de Buk: mock Prism desde su Swagger oficial (ver `buk.md`).
- **Momento wow:** pedir vacaciones por voz y ver la solicitud creada en el "Buk" (mock o tenant demo) en pantalla.
- **Por qué puntúa:** Buk es Gold y probablemente pocos equipos lo usan; la voz resuelve un problema real de acceso. Riesgo: sin tenant de Buk el jurado puede verlo como "mock".

## 6. Pago de turnos con aprobación por voz

- **Qué es:** un encargado dice "págale a los temporeros de esta semana". El agente toma días trabajados y horas extra (Buk `/working_days`, `/attendances/overtime`), calcula montos, muestra el resumen y pide **aprobación por voz**; al aprobar dispara `POST /api/wallet/payout` de Payku para cada uno y concilia.
- **Momento wow:** el sandbox de Payku aprueba montos 1000/2000/3000 y rechaza 1500/2500/3500: en la demo un pago falla a propósito y el agente lo detecta, avisa y reintenta por otra vía.
- **Por qué puntúa:** dos sponsors Gold integrados con sentido, dinero que se mueve con control humano (tema sensible y valorado por jurados de fintech).

## 7. Copiloto de obra: permisos, avalúo y costo en UF

- **Qué es:** para pequeñas constructoras y autoconstrucción: con un **rol SII** trae avalúo, superficie y ubicación (Croma `sii-mapas/property`), busca requisitos del permiso de edificación del municipio (Firecrawl), normativa (Croma `leychile`: OGUC, LGUC) y estima costo con indicadores de la CChC convertidos a UF (mindicador).
- **Momento wow:** "Rol 1234-5 de Ñuñoa, quiero ampliar 20 m²" → ficha con avalúo, pasos del permiso, normas citadas y un rango de costo en UF y CLP.
- **Por qué puntúa:** es el único caso que le habla directo a la **CChC (Gold)**, con datos públicos reales. Ojo: los indicadores de la CChC se descargan desde https://cchc.cl/indicadores (sin API documentada; descárgalos antes) y `sii-mapas` es live (10 créditos Croma por consulta).

## 8. Trueque Arena: evals de agentes en conocimiento chileno

- **Qué es:** un harness abierto que evalúa cualquier agente (endpoint HTTP o MCP) contra las 33 preguntas chilenas de Trueque y un set propio de tareas de gobierno (ej. "¿qué dice el artículo X?", verificado con Croma). Publica un leaderboard y un badge "agent-ready".
- **Momento wow:** en vivo se evalúan 2-3 agentes (incluidos los de otros equipos que acepten) y aparece el ranking con ejemplos de alucinaciones atrapadas.
- **Por qué puntúa:** infraestructura útil para todo el ecosistema, alineada con CENIA. Bajo riesgo técnico, pero menos "wow" emocional: compénsalo con la competencia en vivo.

## 9. Guardrails de dinero para agentes

- **Qué es:** una capa de políticas (proxy o MCP) que cualquier agente usa para mover dinero: límites por día/beneficiario, listas permitidas, confirmación humana por voz o WhatsApp, simulación previa ("dry run") y registro auditable. Adaptadores para Payku (cobros y payouts) y Wallbit (trades, solo lectura o simulado).
- **Momento wow:** se le pide al agente algo peligroso ("transfiere 2 millones a este RUT nuevo") y la capa lo frena, explica la regla y pide confirmación.
- **Por qué puntúa:** seguridad de agentes es tema caliente en el track de infra. Es más abstracta: necesita una historia de usuario concreta en el pitch.

## 10. Ventanilla en mapuzugun

- **Qué es:** el agente de la idea 1 con salida bilingüe español/mapuzugun usando el traductor de CENIA (`CenIA/nllb-200-3.3B-spa-arn`, licencia no comercial) y voz de ElevenLabs.
- **Por qué es riesgosa:** correr un modelo de 3,3B en 24 h, calidad de TTS en mapuzugun no verificada y riesgo de apropiación cultural mal hecha. Úsala como **extensión de 1-2 horas** de la idea 1 solo si sobra tiempo, mostrada en texto.

---

## Recomendación

1. **Idea 1 (Fono Estado)** como producto principal: track gov + premio ElevenLabs + Croma + Firecrawl en una sola demo, y es donde tienes ventaja (voz en tiempo real).
2. **Idea 2 (Payku MCP)** como pieza que se suma a la 1 si el track Payku pide pagos con agentes: el agente de trámites puede cobrar, por ejemplo, un certificado o un permiso. Decide cuando Payku anuncie el track.
3. **Idea 3 (Gov2MCP)** si prefieres el track de infra puro: más ambiciosa técnicamente, mayor riesgo.

Antes de empezar a construir, confirma en el evento: qué pide exactamente el track Payku, si ElevenLabs y Firecrawl entregan créditos o cupones, y si Buk puede dar un tenant demo.
