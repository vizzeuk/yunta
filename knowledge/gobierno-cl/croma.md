# Croma (sponsor): API de datos gubernamentales para agentes

"The API for government data". Registros públicos oficiales como endpoints JSON tipados y como **tools MCP**. Cubre 11 países (Colombia, Perú, México, EE.UU., Brasil, El Salvador, Bolivia, Japón, **Chile**, Venezuela y Guatemala) con unos 450 endpoints. Es sponsor del hackathon: **usarlo bien probablemente suma para su premio**.

Verificado el 29-nov-2026 con la OpenAPI (`https://usecroma.com/openapi.json`) y las docs (`https://docs.usecroma.com/llms.txt`). No se hizo ninguna llamada autenticada.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / docs | https://usecroma.com · https://docs.usecroma.com (índice para LLMs: `https://docs.usecroma.com/llms.txt`; cada página existe en `.md`) |
| API base | `https://api.croma.run` — todos los endpoints de datos son **`POST`** con body JSON |
| MCP | `https://api.croma.run/mcp` (Streamable HTTP; OAuth para clientes interactivos o `Authorization: Bearer <API key>`) |
| Auth | `Authorization: Bearer croma_live_...` |
| Alta | https://platform.usecroma.com/sign-up → crear organización → generar API key. **Self-service e inmediata**, sin tarjeta |
| Plan free | **1.500 créditos/mes**. Dataset request = 1 crédito; live lookup = 10. Respuestas cacheadas y fallidas = 0 |
| Plan gobierno | 100.000 créditos/mes gratis con correo `.gob`/`.gov` (no aplica a Vicente) |
| Pagos | Hobby 20.000 créditos por USD 20 · Standard 100.000 por USD 99 |
| Rate limit | Por organización (todas las keys comparten cupo). En el plan free, techos por hora: Extract/Generate 60/h, Web Search 100/h, Research 10/h |
| Template | https://github.com/croma-ai/croma-chat-template (Next.js + AI SDK + MCP). Es código de terceros: **confirma con la organización si se permite usarlo** |

## Endpoints de Chile (42, todos `POST`)

Todos son **dataset** (1 crédito, milisegundos, traen `as_of`), salvo `sii-mapas/property` (live, 10 créditos).

| Fuente | Endpoints `/cl/...` | Qué |
|---|---|---|
| Ley Chile (BCN) | `leychile/norms-search/v1`, `leychile/norm/v1`, `leychile/articles-search/v1` | Leyes, DFL, DL, decretos, tratados; texto por partes con versiones |
| Poder Judicial | `pjud/{supreme-court,appeals-court,civil-court,criminal-court,family-court,labor-court,labor-collection-court}-rulings-search/v1` y el singular `...-ruling/v1` | Sentencias (unas 310.000 solo de la Suprema desde 2005) |
| Contraloría | `contraloria-cl/dictamenes-search/v1`, `contraloria-cl/dictamen/v1` | Unos 158.000 dictámenes desde 1949 |
| CMF | `cmf/{regulations-search,regulation,opinions-search,opinion,sanctions-search,sanction}/v1` | Normativa, oficios y **sanciones** desde 2002 |
| SII | `sii/{oficios-search,oficio,circulars-search,circular,resolutions-search,resolution,rulings-search,ruling}/v1` | Doctrina tributaria |
| SII Mapas | `sii-mapas/property/v1` | Avalúo fiscal, dirección, superficie y coordenadas por **rol** (`comuna` con código SII, `block`, `lot`) |
| Tribunal Constitucional | `tc-cl/rulings-search/v1`, `tc-cl/ruling/v1` | Sentencias TC |
| Dirección del Trabajo | `dt-cl/pronouncements-search/v1`, `dt-cl/pronouncement/v1` | Dictámenes laborales |
| SUSESO | `suseso/dictamenes-search/v1`, `suseso/dictamen/v1` | Seguridad social |
| TTA | `tta/rulings-search/v1`, `tta/ruling/v1` | Tribunales tributarios y aduaneros |

**Chile NO tiene en Croma:** registro de empresas, vehículos, causas por RUT (solo jurisprudencia publicada), licitaciones ni antecedentes. Esas categorías existen para otros países (Colombia sobre todo). Para Chile usa Mercado Público, datos.gob.cl y SII (ver los otros archivos).

Globales útiles: `/global/web-search/v1`, `/global/extract/markdown/v1`, `/global/extract/json/v1`, `/global/research/v1`, `/global/gleif/*`, `/global/world-bank/*`.

### Parámetros típicos de búsqueda

Todos opcionales; paginación con `page` y `per_page` (1-50).
- `leychile/norms-search`: `query`, `type` (`ley`, `codigo`, `dfl`, `dl`...), `number` (`21450`), `year`, `from_date`/`to_date` (`aaaa-mm-dd`), `status` (`in_force`|`repealed`), `modified_by`.
- `leychile/norm`: `norm_id` (o `official_url`, o `"Ley 21450"`), `offset`, `limit` (1-500 partes). Sigue `next_offset` mientras `has_more` sea verdadero.
- `pjud/supreme-court-rulings-search`: `query`, `case_number` (rol, ej. `13194-2026`), `year`, `matter`, `chamber`, fechas.
- `cmf/sanctions-search`: `query` (nombre de persona o empresa), `kind` (`sanction`|`appeal`|`other`), `resolution_number`, `year`, fechas.
- `contraloria-cl/dictamenes-search`: `query`, `number`, `year`, `criterion` (`generates`...), `status`, `references`, fechas.

### curl

```bash
curl https://api.croma.run/cl/leychile/norms-search/v1 \
  -H "Authorization: Bearer $CROMA_API_KEY" -H "Content-Type: application/json" \
  -d '{"query":"protección de datos personales","status":"in_force","per_page":5}'

curl https://api.croma.run/cl/cmf/sanctions-search/v1 \
  -H "Authorization: Bearer $CROMA_API_KEY" -H "Content-Type: application/json" \
  -d '{"query":"Banco","kind":"sanction","per_page":5}'

curl https://api.croma.run/cl/sii-mapas/property/v1 \
  -H "Authorization: Bearer $CROMA_API_KEY" -H "Content-Type: application/json" \
  -d '{"comuna":"15103","block":18,"lot":1}'
```

### Forma de la respuesta

```json
{"data":{
  "as_of":"...","query":"...","total":123,"total_is_exact":true,"page":1,"per_page":5,"total_pages":25,"count":5,
  "results":[{"norm_id":"1176603","name":"...","type":"ley","number":"21450","title":"...","publication_date":"2022-05-27",
              "repealed":false,"summary":"...","gazette":"...","cve":"...","official_url":"...","xml_url":"..."}]
}}
```

En PJUD, `results[]` trae `case_number`, `ruling_date`, `court`, `chamber`, `case_title`, `matters`, `outcome`, `judges`, `cited_norms`, `excerpt`, `document_url`...

Créditos en headers: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `X-Request-Id`, `X-Cache`.

Errores: `{"error":{"type":"...","code":"...","message":"...","param":"..."}}`. Los relevantes: `401 invalid_api_key`, `402 plan_limit_reached` (sin créditos), `429 rate_limited` (respeta `Retry-After`), `5xx <source>_upstream` (falló la fuente del gobierno). "Sin resultados" **no es 404**: es `200` con lista vacía o `found:false`.

## MCP en 1 minuto

```bash
# Claude Code
claude mcp add --transport http croma https://api.croma.run/mcp --header "Authorization: Bearer $CROMA_API_KEY"
```

```ts
// AI SDK (patrón de la doc oficial)
import { experimental_createMCPClient as createMCPClient } from "ai";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
const mcp = await createMCPClient({ transport: new StreamableHTTPClientTransport(
  new URL("https://api.croma.run/mcp"),
  { requestInit: { headers: { Authorization: `Bearer ${process.env.CROMA_API_KEY}` } } }) });
const all = await mcp.tools();
// Filtra solo Chile: hay más de 400 tools y meterlas todas al prompt gasta contexto y confunde al modelo
const tools = Object.fromEntries(Object.entries(all).filter(([n]) =>
  /^(leychile|pjud|contraloria_cl|cmf|sii|sii_mapas|tc_cl|dt_cl|suseso|tta)_/.test(n)));
```

Los nombres de tools siguen el patrón `<fuente>_<accion>` con guion bajo (ej. `rues_entity_by_nit`). Los nombres exactos de Chile están [sin verificar]: lístalos con `mcp.tools()` y ajusta el regex.

## Fetch REST mínimo

```ts
async function croma<T = any>(path: string, body: object): Promise<T> {
  const r = await fetch(`https://api.croma.run${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.CROMA_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`${r.status} ${j.error?.code}: ${j.error?.message}`);
  return j.data;
}
// await croma("/cl/contraloria-cl/dictamenes-search/v1", { query: "teletrabajo", per_page: 5 })
```

## Gotchas

- 1.500 créditos alcanzan para unas 1.500 búsquedas dataset, pero **solo 150 llamadas live** (sii-mapas, web-search, research). Cachea en desarrollo y no dejes un loop de evals quemando créditos.
- Crea la cuenta **antes** del evento y prueba un endpoint de Chile. Si se acaban los créditos durante el hackathon, pregunta al equipo de Croma en el evento por créditos extra [sin verificar si los regalan].
- `comuna` de `sii-mapas` es el **código SII** (Santiago `13101`, Providencia `15103`), no el CUT del INE (Providencia CUT = `13123`).
- Las cifras del marketing (países y endpoints) varían entre páginas. Fíate de la OpenAPI.

## Ideas de agente

- "Due diligence legal" de una empresa o persona: sanciones CMF + jurisprudencia PJUD + dictámenes, con citas.
- Asistente de cumplimiento para pymes: "¿qué ley y qué dictamen aplican a X?" con texto vigente (`status: in_force`) y cita exacta.
- Tasador rápido: rol de propiedad → avalúo fiscal (sii-mapas) + UF del día (mindicador).
- Monitor: Croma tiene `create_monitor` (beta privada) para alertas por correo sobre datasets nuevos.
