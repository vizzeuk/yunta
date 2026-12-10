# Legislación, Congreso, Contraloría y Diario Oficial

Verificado el 29-nov-2026.

| Fuente | Qué | Acceso | Formato |
|---|---|---|---|
| BCN Ley Chile (`obtxml`) | Texto consolidado de leyes, decretos y códigos, con versiones | En **migración a API-KEY**; sin key responde a ratos | XML |
| datos.bcn.cl | Linked data (RDF) de normas y legisladores | Abierto | SPARQL JSON |
| Cámara de Diputados | Proyectos, votaciones, diputados, sesiones, comisiones | Abierto | XML (ASMX) |
| Senado | Tramitación, votaciones, senadores, comisiones | Abierto | XML |
| Contraloría (CGR) | Dictámenes (unos 158 mil desde 1949) | Sin API oficial; endpoint interno abierto | JSON (Elasticsearch) |
| Diario Oficial | Publicaciones del día (PDF con CVE) | Sin API; web con anti-bot | HTML/PDF |
| Croma (sponsor) | Ley Chile, CGR, PJUD, TC, SII, CMF, DT, SUSESO | API key gratis | JSON, ver `croma.md` |

---

## 1. BCN Ley Chile

- Servicio legacy: `https://www.leychile.cl/Consulta/obtxml?opt=<n>&...` (también responde en `https://www.bcn.cl/leychile/Consulta/obtxml` y `https://nuevo.leychile.cl/servicios/Consulta/obtxml`).
- **Estado al 29-nov-2026:** BCN está migrando a una **API con API-KEY y límites de uso**. Sin key, las llamadas alternan entre `200` y `401` con una página HTML: *"API con autenticación mediante API-KEY ... solicitar su API-KEY"*. Además, sin header `User-Agent` de navegador falla siempre.
- **Solicitar API-KEY:** https://www.bcn.cl/leychile/consulta/legislacion_abierta_web_service (página con JS: ábrela en el navegador). Plazo de entrega: [sin verificar]. **Pídela ya.**
- Esquema XML: https://www.leychile.cl/esquemas/accesoLeyesChilenas4.pdf

| `opt` | Qué | Parámetros |
|---|---|---|
| `7` | Norma consolidada | `idNorma` (ej. `1176603` = Ley 21.450), opcional `idVersion=AAAA-MM-DD` |
| `61` | Búsqueda texto libre | `cadena`, `cantidad` |
| `3` | Últimas normas publicadas | `cantidad` |
| `30` / `6` | Categorías / normas por categoría | [sin verificar] |

```bash
UA="Mozilla/5.0"
curl -A "$UA" "https://www.leychile.cl/Consulta/obtxml?opt=61&cadena=datos%20personales&cantidad=5"
curl -A "$UA" "https://www.leychile.cl/Consulta/obtxml?opt=7&idNorma=1176603"
curl -A "$UA" "https://www.leychile.cl/Consulta/obtxml?opt=3&cantidad=10"
# Con API-KEY: el nombre del parámetro o header está [sin verificar]; revisar la doc al recibir la key
```

Forma de la respuesta:
- `opt=61`: `<Normas total='1843'><Norma><IdNorma>141599</IdNorma><TiposNumeros>...<Numero>19628</Numero>...`
- `opt=7`: `<Norma normaId= fechaVersion= derogado=>` → `<Identificador fechaPublicacion=><TiposNumeros>`, `<Metadatos><TituloNorma>`, `<Encabezado>`, `<EstructurasFuncionales><EstructuraFuncional><Texto>` (artículos, anidados), `<Promulgacion>`, `<Anexos>`. Namespace `http://www.leychile.cl/esquemas`. El texto trae entidades HTML (`&#211;`).

Gotchas:
- Reintenta ante `401` con backoff y cachea todo. Para una demo, **no dependas del acceso sin key**: usa Croma (`/cl/leychile/*`) como respaldo.
- `idNorma` no es el número de ley. Busca primero con `opt=61`.
- El XML es grande (la Ley 21.450 pesa unos 97 KB). Parsea con `fast-xml-parser` y segmenta por `EstructuraFuncional` antes de mandárselo al LLM.

```ts
import { XMLParser } from "fast-xml-parser";
async function leychile(params: Record<string, string>) {
  const r = await fetch(`https://www.leychile.cl/Consulta/obtxml?${new URLSearchParams(params)}`,
    { headers: { "User-Agent": "Mozilla/5.0" } });
  if (r.status === 401) throw new Error("LeyChile pide API-KEY (reintentar o usar Croma)");
  return new XMLParser({ ignoreAttributes: false }).parse(await r.text());
}
// await leychile({ opt: "61", cadena: "teletrabajo", cantidad: "5" })
```

## 2. datos.bcn.cl (SPARQL)

```bash
curl -G "https://datos.bcn.cl/sparql" -H "Accept: application/sparql-results+json" \
  --data-urlencode "query=SELECT ?s WHERE { ?s ?p ?o } LIMIT 5"
```

El endpoint responde (Virtuoso). La ontología de normas y parlamentarios está [sin verificar]; explórala con `SELECT DISTINCT ?type WHERE { ?s a ?type } LIMIT 100`. Sirve para grafos de leyes y legisladores, pero no es lo más rápido en 24 h.

## 3. Cámara de Diputados: opendata.camara.cl

Base: `https://opendata.camara.cl/camaradiputados/WServices/<Servicio>.asmx/<operacion>?<params>` (GET, XML, sin auth).

| Servicio | Operaciones |
|---|---|
| `WSLegislativo` | `retornarProyectoLey?prmNumeroBoletin=1-07`, `retornarProyectosLeyxNumeroLey`, `retornarMocionesXAnno`, `retornarMensajesXAnno`, `retornarVotacionesXAnno`, `retornarVotacionesXProyectoLey`, `retornarVotacionDetalle`, `retornarTramitesConstitucionales`, `retornarTramitesReglamentarios`, `retornarMaterias`, `retornarLegislaturaActual`, `retornarLegislaturas`, `retornarPeriodoLegislativoActual`, `retornarPeriodosLegislativos`, `retornarDocumentoIngresoProyectoLey` |
| `WSDiputado` | `retornarDiputadosPeriodoActual`, `retornarDiputados`, `retornarDiputado`, `retornarDiputadosXPeriodo` |
| `WSSala` | `retornarSesionesXAnno`, `retornarSesionesXLegislatura`, `retornarSesionAsistencia` |
| `WSComision` | `retornarComisionesVigentes`, `retornarComision`, `retornarComisionesXPeriodo`, `retornarSesionesXComisionYAnno` |

Los parámetros de cada operación se ven en `https://opendata.camara.cl/camaradiputados/WServices/<Servicio>.asmx?op=<operacion>`.

```bash
curl "https://opendata.camara.cl/camaradiputados/WServices/WSLegislativo.asmx/retornarProyectoLey?prmNumeroBoletin=1-07"
curl "https://opendata.camara.cl/camaradiputados/WServices/WSDiputado.asmx/retornarDiputadosPeriodoActual"
```

Gotcha: namespace XML `http://opendata.camara.cl/camaradiputados/v1`. Algunas fechas vienen raras (vimos `FechaInicio` 2030-03-10 en el período actual); valida antes de mostrar.

## 4. Senado: tramitacion.senado.cl/wspublico

```bash
curl "https://tramitacion.senado.cl/wspublico/tramitacion.php?boletin=8575"   # proyecto + trámites
curl "https://tramitacion.senado.cl/wspublico/votaciones.php?boletin=8575"    # votaciones con detalle
curl "https://tramitacion.senado.cl/wspublico/senadores_vigentes.php"
curl "https://tramitacion.senado.cl/wspublico/comisiones.php"
```

XML sin auth. `boletin` va sin dígito verificador (`8575`, no `8575-05`). `tramitacion.php?fecha=` no respondió.

## 5. Contraloría: dictámenes

Sin API oficial documentada. El buscador web usa un endpoint Elasticsearch abierto (lo usa `alvarosdev/lex-chile-mcp`):

```bash
curl -X POST "https://www.contraloria.cl/apibusca/search/dictamenes" \
  -H "Content-Type: application/json" -H "Accept: application/json" -H "Origin: https://www.contraloria.cl" \
  -d '{"search":"teletrabajo","exact_search":false,"options":[],"order":"date","date_name":"fecha_documento","source":"dictamenes","page":0}'
# -> {"hits":{"total":{"value":104},"hits":[{"_id":"D465N26","_source":{"documento_completo":"N° D465 Fecha: 13-11-2026 ...", ...}}]}}
```

- HTML y PDF de un dictamen: `https://www.contraloria.cl/buscadorpdf/dictamenes/<id>/html` y `.../pdf`.
- **No oficial:** puede cambiar sin aviso. Deja **3-4 s entre requests** (recomendación de lex-chile-mcp para evitar bloqueo). Alternativa estable: Croma `/cl/contraloria-cl/dictamenes-search/v1`.

## 6. Diario Oficial

- Sin API. `https://www.diariooficial.interior.gob.cl/edicionelectronica/index.php?date=DD-MM-AAAA` devuelve `403` sin User-Agent y `302` con él (protección anti-bot o sesión).
- Patrón de PDFs: `https://www.diariooficial.interior.gob.cl/publicaciones/AAAA/MM/DD/<edicion>/01/<CVE>.pdf` (visto en resultados de búsqueda; el scraping está [sin verificar]).
- Alternativas: Ley Chile trae el CVE y el link del DO para cada norma (Croma `norms-search` devuelve `gazette`, `gazette_number` y `cve`). Para scraping, usa Firecrawl (sponsor).

## Ideas de agente

- "Explícame esta ley": búsqueda → texto consolidado → respuesta con cita al artículo exacto.
- Seguimiento de proyectos: boletín → trámites y votaciones (Cámara + Senado) → alerta en lenguaje simple.
- "¿Mi municipio puede hacer X?": búsqueda de dictámenes CGR con citas verificables.
- "Cómo votó mi diputado": votaciones por proyecto cruzadas con el padrón de diputados.
