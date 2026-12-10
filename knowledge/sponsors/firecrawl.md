# Firecrawl (sponsor Silver, créditos para todos los participantes)

Web → datos para agentes: scrape a Markdown/JSON, búsqueda web con contenido, crawl y map de sitios, `/agent` (investigación autónoma), parse de PDF/Word/Excel, monitoreo de cambios con webhook y un navegador interactivo. Tiene **MCP oficial** y CLI.

Verificado el 4-dic-2026 con `https://docs.firecrawl.dev/llms.txt` y npm. Se probó el acceso sin key y **fue rechazado**: "your IP address looks like a VPN or proxy, so Firecrawl can't be used without an API key". Saca una key igual.

## Resumen

| Ítem | Valor |
|---|---|
| API | `https://api.firecrawl.dev/v2` · `Authorization: Bearer fc-...` |
| SDK Node | `firecrawl` 4.58.0 (`import { Firecrawl } from "firecrawl"`). El nombre antiguo `@mendable/firecrawl-js` sigue publicado |
| MCP | Remoto: `https://mcp.firecrawl.dev/v2/mcp` (Streamable HTTP; con header `Authorization: Bearer <key>` expone todas las tools; sin key solo `firecrawl_search`, `firecrawl_scrape`, `firecrawl_parse`). OAuth: `https://mcp.firecrawl.dev/v2/mcp-oauth`. Local: paquete `firecrawl-mcp` 3.42.0 |
| CLI | `npm install -g firecrawl-cli` → `firecrawl login` |
| Alta | https://www.firecrawl.dev/app/api-keys (Google o GitHub). Inmediata, **1.000 créditos gratis** |
| Créditos del evento | Los da el sponsor. El formato estándar de "partner credits" es **10.000 créditos que vencen en 3 meses**, con límites del plan Free (2 navegadores concurrentes) [sin verificar cantidad para este evento] |
| Vercel | Integración en Vercel Marketplace que inyecta `FIRECRAWL_API_KEY` |

```bash
# Claude Code (para que tus agentes de desarrollo también lo usen)
claude mcp add --transport http firecrawl https://mcp.firecrawl.dev/v2/mcp --header "Authorization: Bearer $FIRECRAWL_API_KEY"
```

## Costos en créditos

| Operación | Créditos |
|---|---|
| Scrape / Crawl | 1 por página (+1 por página de PDF) |
| Map | 1 por llamada |
| Search | 2 por cada 10 resultados (+ scrape de cada resultado si pides contenido) |
| JSON mode (extracción con LLM) | **+4 por página** |
| `/agent` | Dinámico; **5 corridas gratis al día**, luego por uso. Limita con `maxCredits` |
| Interact (navegador) | 2-7 por minuto de navegador |
| Government Index (`/search/gov`) | Gratis, pero es **de EE. UU.**: no sirve para leyes chilenas (usa Croma) |

## Endpoints más útiles para un agente

| # | Endpoint | Para qué |
|---|---|---|
| 1 | `POST /v2/scrape` con `formats: ["markdown"]` o `[{ type: "json", schema }]` | Leer una ficha (ChileAtiende, un municipio, una licitación) y devolver campos tipados |
| 2 | `POST /v2/search` con `location: "Chile"`, `scrapeOptions` | Tool "busca en la web y trae el contenido" en una llamada. `sources: ["web","news"]` |
| 3 | `POST /v2/map` + `POST /v2/crawl` (con `limit`) | Indexar un sitio gubernamental completo para RAG (ej. todas las fichas de un servicio) |
| 4 | `POST /v2/parse` (multipart `file`) o scrape de la URL del PDF | Bases de licitación, resoluciones, PDFs del Diario Oficial → Markdown |
| 5 | `POST /v2/agent` (`prompt`, `schema`, `model: "spark-2"`, `maxCredits`) | Investigación sin URLs: "encuentra los requisitos y costos de X en sitios oficiales" |
| Extra | `/v2/monitor` | Revisión programada con webhook cuando una página cambia (ej. nuevas bases, cambios en un trámite) |

## Snippet (Next.js)

`app/api/tools/ficha-tramite/route.ts`

```ts
import { Firecrawl } from "firecrawl";
import { z } from "zod";

const fc = new Firecrawl({ apiKey: process.env.FIRECRAWL_API_KEY });

const Ficha = z.object({
  nombre: z.string(),
  requisitos: z.array(z.string()),
  costo: z.string().optional(),
  donde_se_hace: z.string().optional(),
  plazo: z.string().optional(),
});

export async function POST(req: Request) {
  const { url } = await req.json(); // ej. una ficha de www.chileatiende.gob.cl
  const doc = await fc.scrape(url, {
    formats: [{ type: "json", schema: Ficha }],
    onlyMainContent: true,
    maxAge: 86_400_000, // usa caché de hasta 1 día: más rápido y no repite trabajo
  });
  return Response.json({ fuente: url, ficha: doc.json });
}
```

Búsqueda con contenido:

```ts
const res = await fc.search("requisitos licencia de conducir clase B Chile", {
  limit: 5,
  location: "Chile",
  scrapeOptions: { formats: ["markdown"] },
});
// res.web: [{ url, title, description, markdown? }]
```

## Gotchas

- **Sin key no funciona desde redes que parecen VPN/proxy** (probado). La wifi del evento puede caer en esa categoría: configura la key antes.
- `crawl` sin `limit` tiene default 10.000 páginas. **Siempre** pon `limit` (20-200) o te comes los créditos.
- JSON mode suma 4 créditos por página. Para muchas páginas, scrapea Markdown y extrae con tu propio LLM.
- En v2 el esquema va dentro de `formats` (`{ type: "json", schema }`); `jsonOptions` de v1 ya no existe.
- Se cobra aunque el sitio devuelva 403/404 (Firecrawl sí devolvió un documento). Revisa `metadata.statusCode`.
- Sitios chilenos con anti-bot (Diario Oficial) pueden requerir `proxy: "enhanced"` (sin costo extra) o simplemente no ser scrapeables. Ten respaldo grabado.
- Respeta términos de uso y no scrapees datos personales (padrón, Registro Civil).

## Ideas de agente con Firecrawl

- **RAG de trámites del Estado**: la API de ChileAtiende no da tokens nuevos; Firecrawl `map` + `crawl` de las fichas → base consultable por un agente de voz (ver `knowledge/gobierno-cl/otros.md`).
- **Radar de cambios normativos o de licitaciones** con `/v2/monitor` y webhook a tu agente.
- **"Agent-ready gov" como producto**: convertir un sitio gubernamental sin API en un servidor MCP tipado (scrape + JSON schema + caché) y publicarlo. Calza en ambos tracks.
