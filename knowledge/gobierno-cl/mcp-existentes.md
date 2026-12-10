# MCP servers existentes para datos públicos de Chile

Búsqueda en GitHub y en directorios de MCP, 29-nov-2026. Ninguno es oficial del Estado. **Regla del evento: no se puede traer código del proyecto.** Usar paquetes open source publicados (npm, pip, brew) como dependencia *probablemente* está permitido, igual que cualquier librería, pero **confírmalo con la organización** antes de basar la demo en uno. Como mínimo sirven como **referencia** de endpoints y gotchas.

| Repo / servicio | Lenguaje | Cubre | Auth | Notas |
|---|---|---|---|---|
| **Croma** `https://api.croma.run/mcp` (sponsor) | Hosted | Ley Chile, PJUD, CGR, CMF, SII, TC, DT, SUSESO, TTA (+10 países) | API key gratis | Ver `croma.md`. El más robusto y suma para el premio del sponsor |
| [MarcoValdiviesoB/mcp-datos-gob-cl](https://github.com/MarcoValdiviesoB/mcp-datos-gob-cl) | Go (binario, stdio/HTTP) | datos.gob.cl (búsqueda + **consulta DataStore**), Registro de Empresas, mindicador, sismos, SINCA, farmacias de turno, Mercado Público | Solo ticket MP | MIT · `brew install --cask marcovaldiviesob/tap/mcp-datos-gob-cl`. La mejor referencia "todo en uno" |
| [gerardbourguett/mcp-chilegob-dataset](https://github.com/gerardbourguett/mcp-chilegob-dataset) | TypeScript (Hono + MCP SDK), npm `mcp-chilegob-dataset` | datos.gob.cl (CKAN) | Ninguna | MIT |
| [IanGuiloff/LeyChile-mcp](https://github.com/IanGuiloff/LeyChile-mcp) | Python (FastMCP), stdio y HTTP | Ley Chile `obtxml` (opt 61, 7, 3, 30, 6), parseo de artículos, citas, vigencia | Ninguna (afectado por la migración de BCN a API-KEY) | Buena referencia de parseo del XML |
| [alvarosdev/lex-chile-mcp](https://github.com/alvarosdev/lex-chile-mcp) | Go, HTTP `:8000/mcp` | Ley Chile + **Contraloría** (`/apibusca/search/dictamenes`) | Ninguna | MIT · recomienda 3-4 s entre requests a contraloria.cl |
| [elpabloultron/open-legal-chile](https://github.com/elpabloultron/open-legal-chile) | Python (PyPI `openlegal-chile`) | Más de 100 tools legales: BCN, CGR, DT, PJUD, CMF, SII, SMA, TDLC + corpus de doctrina | Ninguna | Apache-2.0 · muy grande; úsalo como referencia |
| [billibu-n/mcp-leyes-chile](https://github.com/billibu-n/mcp-leyes-chile) | Python | Leyes con cita verificable | — | Apache-2.0 |
| [pipeworx-io/mcp-chile-law](https://github.com/pipeworx-io/mcp-chile-law) · [mcp-chile-procurement](https://github.com/pipeworx-io/mcp-chile-procurement) | Hosted (`https://gateway.pipeworx.io/chile-law/mcp`, `.../chile-procurement/mcp`) | Ley Chile; Mercado Público | Sin cuenta para las primeras llamadas; key gratis sube a 200/día | Gateway de terceros que agrega unas 30 meta-tools al listado |
| [FelipeMv2301/MCP-MercadoPublico](https://github.com/FelipeMv2301/MCP-MercadoPublico) | Python | API Mercado Público | Ticket | Sin licencia (no reutilizar código) |
| [MaykolMedrano/mcp_sinim](https://github.com/MaykolMedrano/mcp_sinim) | Python (PyPI `mcp-sinim`) | SINIM: datos municipales (presupuestos, indicadores por comuna) | Ninguna | MIT · útil para ideas municipales |
| [albertomarturelo/sii](https://github.com/albertomarturelo/sii) | TypeScript (core + CLI + MCP) | Automatiza la **propia** cuenta SII del usuario | Credenciales del contribuyente | MIT · no sirve para consultar a terceros |
| [icicaf-development-group/icicaf-ia-mcp-cmf](https://github.com/icicaf-development-group/icicaf-ia-mcp-cmf) | — | CMF | — | Abandonado (abr-2025) |

## Cómo conectar uno rápido en Claude Code

```bash
claude mcp add --transport http croma https://api.croma.run/mcp --header "Authorization: Bearer $CROMA_API_KEY"
claude mcp add --transport http pipeworx-chile-law https://gateway.pipeworx.io/chile-law/mcp
```

## Hueco de mercado (oportunidad para el track "agent-ready government")

No hay un MCP que cubra bien, en un solo lugar y con buena DX:
- **Transporte en tiempo real** (predictor de Red + estado de Metro + GTFS): no existe ninguno.
- **Mercado Público + OCDS + SII nóminas + Registro de Empresas** cruzados (KYB y transparencia del gasto).
- **Trámites** (ChileAtiende): la API está cerrada a nuevos tokens, así que un MCP basado en scraping (Firecrawl) con fichas estructuradas sería nuevo.
- **Descubrimiento**: un MCP que diga "qué fuente pública responde esta pregunta" (catálogo semántico sobre datos.gob.cl + APIs de este pack).
