# Datos públicos de Chile para agentes: índice

Pack de conocimiento para Hack Infra Futuro 2026 (track "Agent-ready government"). Las fuentes se verificaron con llamadas reales el **29-nov-2026**; lo no probado está marcado como `[sin verificar]`. Los endpoints y nombres se copian tal cual.

**Primero:** `checklist-antes-del-evento.md` (keys que tardan días: Mercado Público, CMF, Ley Chile).

## Índice

Acceso: **Abierto** = sin auth · **Key inmediata** = registro self-service · **Key con espera** = formulario o aprobación · **Restringido** = no disponible para un dev externo.

| Fuente | Qué datos | Acceso | Formato | Calidad | Detalle | Idea de agente |
|---|---|---|---|---|---|---|
| Croma (sponsor) | Leyes, jurisprudencia PJUD, dictámenes CGR, sanciones CMF, doctrina SII, avalúo por rol | Key inmediata (1.500 créditos/mes gratis) | JSON POST + **MCP** | Alta, tipado, con `as_of` | [croma.md](croma.md) | Due diligence legal de empresa o persona con citas |
| Mercado Público (API) | Licitaciones, OC, proveedores, organismos | **Key con espera** (ticket vía ClaveÚnica); demo pública compartida | JSON | Buena; lenta, sin concurrencia, 10k req/día | [mercado-publico.md](mercado-publico.md) | Radar de licitaciones para pymes |
| Mercado Público OCDS + masivo | Procesos OCDS; CSV mensuales | Abierto | JSON / ZIP CSV | Buena | [mercado-publico.md](mercado-publico.md) | Análisis de gasto público por organismo |
| datos.gob.cl (CKAN) | Unos 3.200 datasets; DataStore consultable | Abierto | JSON | Dispar, muchos desactualizados | [datos-gob.md](datos-gob.md) | Agente que descubre y consulta datasets en lenguaje natural |
| Registro de Empresas y Sociedades | Constituciones y modificaciones 2013-2026 | Abierto (vía datos.gob.cl) | JSON/CSV | Buena (solo régimen simplificado) | [empresas-sii.md](empresas-sii.md) | Empresas nuevas por comuna, KYB |
| SII nóminas | RUT y razón social de 3,45 millones de PJ, rubro, tamaño, direcciones | Abierto (descarga) | TXT tab, latin-1 | Alta, actualizada (nov-2026) | [empresas-sii.md](empresas-sii.md) | RUT → ficha de empresa offline |
| SII consultas en línea | Situación tributaria de terceros | **Restringido** (captcha, sin API) | — | — | [empresas-sii.md](empresas-sii.md) | — |
| BCN Ley Chile | Texto consolidado de normas y versiones | Abierto intermitente → **Key con espera** (migrando a API-KEY) | XML | Alta | [ley-chile.md](ley-chile.md) | "Explícame esta ley" con cita al artículo |
| Cámara de Diputados | Proyectos, votaciones, diputados, sesiones | Abierto | XML | Buena | [ley-chile.md](ley-chile.md) | Cómo votó mi diputado |
| Senado | Tramitación, votaciones, senadores, comisiones | Abierto | XML | Buena | [ley-chile.md](ley-chile.md) | Seguimiento de proyectos de ley |
| Contraloría | Dictámenes | Abierto no oficial (endpoint del buscador) | JSON | Buena; frágil | [ley-chile.md](ley-chile.md) | "¿Mi municipio puede hacer X?" |
| Diario Oficial | Publicaciones (PDF con CVE) | Sin API, anti-bot | HTML/PDF | — | [ley-chile.md](ley-chile.md) | Resumen diario de normas nuevas (vía Ley Chile) |
| mindicador.cl | UF, dólar, euro, UTM, IPC, TPM, cobre | Abierto (no oficial) | JSON | Buena, sin SLA | [banco-central-cmf.md](banco-central-cmf.md) | Tool de conversión UF/USD → CLP |
| Banco Central BDE | Miles de series económicas | Key inmediata | JSON | Oficial, alta | [banco-central-cmf.md](banco-central-cmf.md) | Explicador macro en lenguaje simple |
| CMF API Bancos | Indicadores; balances y fichas de bancos | **Key con espera** (formulario) | JSON/XML | Oficial | [banco-central-cmf.md](banco-central-cmf.md) | Comparador de bancos |
| GTFS DTPM | Buses Red, Metro, EFE: rutas, paradas, frecuencias | Abierto (ZIP) | GTFS CSV | Oficial, alta | [transporte.md](transporte.md) | Planificador accesible |
| Red predictor | Próximos buses por paradero (tiempo real) | Abierto no oficial (JWT scrapeado) | JSON | Funciona; frágil | [transporte.md](transporte.md) | "¿Cuándo pasa mi micro?" por voz o WhatsApp |
| Metro estado de red | Estado por línea y estación | Abierto no oficial | JSON | Buena | [transporte.md](transporte.md) | Alertas de cierres de estaciones |
| INE (INE.Stat SDMX) | Empleo, remuneraciones, 381 datasets | Abierto | SDMX-JSON | Oficial; formato complejo | [otros.md](otros.md) | Dashboard de empleo regional |
| DEIS / MINSAL | Defunciones, egresos, urgencias | Descargas | CSV/ZIP | Oficial; URLs [sin verificar] | [otros.md](otros.md) | Vigilancia de urgencias respiratorias |
| Farmanet MINSAL | Farmacias de turno hoy | Abierto | JSON | Buena | [otros.md](otros.md) | Farmacia de turno más cercana |
| MINEDUC | Matrícula, rendimiento, directorio de colegios | Descargas | RAR/CSV | Oficial | [otros.md](otros.md) | "Elige colegio" |
| Servel | Resultados electorales | Descargas | XLSX/PDF | Oficial | [otros.md](otros.md) | Explorador electoral por comuna |
| SINCA / sismos | Calidad del aire, sismos | Abierto no oficial | JSON | Buena | [otros.md](otros.md) | Alertas ambientales |
| Geodatos DPA (MOP, BCN, IDE) | Polígonos y códigos CUT de regiones y comunas | Abierto | ArcGIS REST / SHP | Oficial | [otros.md](otros.md) | Mapas y cruces por comuna |
| ClaveÚnica | Login ciudadano (OIDC) | **Restringido** (instituciones o convenio) | OIDC | — | [otros.md](otros.md) | Simular con mock OIDC |
| ChileAtiende API | Fichas de trámites | **Restringido** (no acepta nuevos tokens) → scraping | JSON/HTML | — | [otros.md](otros.md) | RAG de trámites con Firecrawl |
| Registro Civil | Personas, vehículos | **Restringido** | — | — | [empresas-sii.md](empresas-sii.md) | Usar datos sintéticos |
| MCP existentes | datos.gob, leyes, CGR, Mercado Público | Varios | MCP | Comunitarios | [mcp-existentes.md](mcp-existentes.md) | Referencia y huecos de mercado |

## Recetas rápidas (combinaciones que sirven para una demo)

- **KYB / transparencia:** SII nómina (RUT → nombre) + RES (constitución, capital) + Mercado Público (OC del proveedor) + Croma CMF sanciones + mindicador (montos en UF).
- **Asistente legal ciudadano:** Croma Ley Chile + CGR + PJUD, con Ley Chile `obtxml` de respaldo.
- **Movilidad por voz:** predictor Red + estado de Metro + GTFS + ElevenLabs.
- **Trámites:** fichas ChileAtiende (Firecrawl) + mock de ClaveÚnica + geodatos para sucursales.

## Reglas generales para los agentes de código

1. Cachea todo en disco (SQLite o JSON) desde la primera llamada. Varias fuentes son lentas, frágiles o tienen cuota.
2. Ten un **modo demo** con respuestas grabadas para cada fuente no oficial (Red, Metro, Contraloría, Ley Chile sin key).
3. Usa `User-Agent: Mozilla/5.0` en fuentes gubernamentales (Ley Chile y Diario Oficial fallan sin él).
4. Encoding: muchos archivos son **latin-1** y usan `;` o tab como separador.
5. Códigos de comuna: CUT (INE/SUBDERE) ≠ código SII ≠ código MINSAL ≠ región de Mercado Público. Normaliza por nombre o CUT.
6. Formato de números chileno (`41.433,00`): parsea con `replace(/\./g,"").replace(",",".")`.
7. Nada de datos personales reales en la demo (padrón, Registro Civil, patentes).
