# Sponsors de Hack Infra Futuro 2026: índice

> **Actualización (5-dic, sitio del evento):** Gold = Payku, CChC y **Holding Patagónica** (track Simulaciones y Transporte). **Buk pasó a Silver.** Nuevos Silver: **Mistral AI** (USD 40 en créditos a los primeros 150 equipos: pedirlos temprano) y **Skyward AI**. Detalle en `../jurado-y-angulos.md`.

Qué ofrece cada sponsor a un dev, cómo acceder y dónde calza. Verificado el **4-dic-2026** con docs oficiales, npm, Hugging Face y llamadas públicas sin credenciales. Lo no probado está marcado `[sin verificar]`. Usar plataformas de sponsors probablemente suma puntos y hay premios por sponsor.

**Primero:** las ideas están en [ideas-con-sponsors.md](ideas-con-sponsors.md). Las credenciales de datos públicos, en [../gobierno-cl/checklist-antes-del-evento.md](../gobierno-cl/checklist-antes-del-evento.md).

## Tabla

| Sponsor | Qué ofrece a devs | Acceso / rapidez | Créditos en el evento | Track donde calza | Idea de uso fuerte | Detalle |
|---|---|---|---|---|---|---|
| **Payku** (Gold) | API REST de pagos: links de pago, webhooks, suscripciones, payouts desde wallet, anulaciones, conciliación | Sandbox `des.payku.cl` con tarjetas de prueba; tokens en `des.payku.cl/usuarios/tokenintegracion` [sin verificar si el registro es self-service] | No anunciados | **Track Payku** (por anunciar), Agent infra | Servidor MCP de Payku + checkout por voz que cierra el pago en vivo | [payku.md](payku.md) |
| **Buk** (Gold) | API REST de RR.HH. y remuneraciones: colaboradores, vacaciones, liquidaciones, licencias, asistencia (Swagger público) | Key solo desde un tenant cliente (Configuración → Accesos API). **Sin sandbox**: pedir tenant demo o usar mock del Swagger | No anunciados | Gov (Dirección del Trabajo), sponsor | "Mi RR.HH. por voz" para trabajadores sin computador | [buk.md](buk.md) |
| **CChC** (Gold) | Sin API. Indicadores descargables en https://cchc.cl/indicadores (descarga de selección o todos) [sin verificar formato] | Descarga directa | — | Agent-ready gov | Copiloto de obra: rol SII → avalúo + permisos + costo en UF | ver abajo |
| **ElevenLabs** (Silver) | ElevenAgents (voz + tools + MCP), TTS streaming, STT Scribe, diseño de voz, SDK React, hosted MCP | Self-service inmediato. Free: 15 min de agente; Starter USD 1 el primer mes (75 min) | No confirmados; hay premio "Mejor uso de ElevenLabs" | Cualquiera (voz como interfaz) | Agente de trámites por voz chilena que consulta datos y actúa | [elevenlabs.md](elevenlabs.md) |
| **Firecrawl** (Silver) | Scrape/search/crawl/map/parse/agent/monitor + MCP oficial + CLI | Self-service inmediato, 1.000 créditos al registrarse. Sin key **falla desde IPs tipo VPN/proxy** (probado) | **Sí, a todos** (formato estándar: 10.000 que vencen en 3 meses) [sin verificar cantidad] | Gov (sitios sin API), Agent infra | Convertir sitios del Estado sin API en tools/MCP tipados | [firecrawl.md](firecrawl.md) |
| **Croma** (Silver) | 42 endpoints de Chile (leyes, PJUD, CGR, CMF, SII, DT, SUSESO, TTA) + MCP. Sin cambios al 4-dic (OpenAPI: 42 rutas `/cl/`, 460 en total) | Self-service inmediato, 1.500 créditos/mes | **Sí, a todos** | Agent-ready gov | Columna vertebral legal con citas para cualquier agente de gobierno | [../gobierno-cl/croma.md](../gobierno-cl/croma.md) |
| **Wallbit** (Silver) | API pública de neobanco ("Wallbit for Agents"): saldos, transacciones, tipo de cambio, activos, trades | Cuenta Wallbit con **KYC** (puede tardar días). **Sin sandbox**, dinero real. Disponibilidad en Chile [sin verificar] | No anunciados | Agent infra (guardrails financieros) | Capa de políticas que frena trades/pagos riesgosos de un agente | [wallbit.md](wallbit.md) |
| **CENIA** (Silver) | Latam-GPT 70B en HF (sin API hospedada), benchmarks CHOCLO y Trueque, corpus, traductores español→mapuzugun/rapa nui | Hugging Face abierto (corpus con aceptación de términos) | — | Agent infra (evals), gov (inclusión) | Evals de agentes en conocimiento chileno con Trueque (33 preguntas de Chile) | [cenia.md](cenia.md) |
| **Markip** (Silver) | Sin API. Servicio de registro de marcas ante INAPI (markip.cl) | — | — | Pitch | Ver abajo | ver abajo |
| **Wispr Flow** (Silver) | App de dictado; tiene API de voz a texto (WebSocket/REST) bajo contrato | App inmediata; API vía Developer Platform con facturación [sin verificar acceso self-service] | — | Productividad propia | Ver abajo | ver abajo |
| **Smart Plus Robotics** (Silver) | Sin superficie dev pública | — | — | Pitch | Ver abajo | ver abajo |

## Qué hacer esta noche (orden)

1. **ElevenLabs:** crear cuenta, API key, un agente de prueba en español (`es` + `eleven_flash_v2_5`) y probar el quickstart de Next.js. Decidir si pagar Starter (USD 1) por los 75 minutos.
2. **Firecrawl:** crear cuenta y key (1.000 créditos). Probar un `scrape` de una ficha de ChileAtiende. Agregar el MCP a Claude Code.
3. **Croma:** si aún no está, ver el checklist de `gobierno-cl/`.
4. **Payku:** crear cuenta en el ambiente de desarrollo (`des.payku.cl`) y sacar tokens público y privado. Si no se puede, llevar la pregunta al stand el viernes temprano. Probar `POST /api/transaction` con la VISA de prueba.
5. **Buk:** escribir a la organización o al equipo de Buk pidiendo tenant demo + API key para el hackathon. Mientras, dejar listo el mock con Prism.
6. **Wallbit:** solo si ya tienes cuenta verificada. Si no, no vale la pena esta noche.
7. **CENIA:** nada que registrar. Opcional: aceptar términos del corpus en Hugging Face.

Guarda todas las keys en `.env.local` fuera del repo. Nunca en estos archivos.

## Sponsors sin superficie dev

- **Cámara Chilena de la Construcción (CChC, Gold):** gremio de la construcción. Publica indicadores sectoriales descargables (https://cchc.cl/indicadores) y reportes como el IMACON (actividad) y el informe MACh; varias series también están en la BDE del Banco Central. Encaja con un agente de permisos de obra, tasación por rol SII (Croma `sii-mapas`), licitaciones del MOP en Mercado Público o seguridad laboral en obra. En el pitch: la vivienda y la obra pública mueven mucho gasto del Estado y trámites lentos que un agente puede ordenar.
- **Markip:** servicio de registro de marcas en Chile (markip.cl, Las Condes). No tiene API. Úsalo en el pitch como siguiente paso real ("ya buscamos el nombre en INAPI y lo registraríamos con Markip") o como fuente de una idea: agente que revisa si un nombre de marca choca con registros de INAPI antes de lanzar (la búsqueda de INAPI es pública vía web; ChileAtiende ficha 54578).
- **Wispr Flow:** dictado por voz que limpia muletillas y corrige nombres. Úsalo tú para dictarle a Claude Code y escribir el pitch más rápido. Tiene una API (WebSocket `/ws`, REST `/api`, tokens de cliente) documentada en https://api-docs.wisprflow.ai, pero se factura por contrato: no la pongas en el camino crítico.
- **Smart Plus Robotics:** startup chileno-estadounidense de sistemas robóticos autónomos para minería, infraestructura crítica y defensa (según su LinkedIn y Forbes Chile: dirigida desde San Francisco, acelerada por The Residency) [sin verificar]. Sin API. Calza en el pitch si tu agente habla de seguridad en faenas o infraestructura crítica, o como contacto para después del hackathon.

## Organizadores

Velum Labs (YC), indies.cl, Alianza Emprende y UDD. No son sponsors técnicos; considera que Velum Labs (YC) probablemente valora producto usable y velocidad de ejecución, e indies.cl la cultura de "lanzar y cobrar" [inferencia].
