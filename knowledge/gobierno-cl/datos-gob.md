# datos.gob.cl (CKAN)

Portal nacional de datos abiertos. Catálogo CKAN con unos 3.200 datasets de cientos de organismos. Algunos recursos están cargados en el **DataStore**: se pueden consultar fila por fila por API sin bajar el CSV. Lo demás es metadata más un link de descarga (CSV, XLSX, a veces Google Sheets o páginas externas).

Verificado el 29-nov-2026.

## Resumen

| Ítem | Valor |
|---|---|
| Base | `https://datos.gob.cl/api/3/action/` |
| Auth | Ninguna para lectura |
| Formato | JSON `{"help":..., "success":true, "result":...}` |
| Límites | No publicados. Sé razonable: menos de 5 req/s |
| Calidad | Muy dispar. Muchos datasets están desactualizados o solo enlazan a sitios externos. Revisa `metadata_modified` |
| `datastore_search_sql` | **Deshabilitado** (`Action name not known`) |

## Endpoints útiles

| Acción | Uso |
|---|---|
| `package_search?q=&rows=&start=&fq=` | Buscar datasets. `fq=organization:<slug>`, `fq=res_format:CSV` |
| `package_show?id=<name o id>` | Dataset con su lista de `resources` (cada una con `id`, `format`, `url`, `datastore_active`) |
| `organization_list` / `organization_show?id=` | Organismos (slugs como `carabineros_de_chile`, `subsecretaria_de_economia`) |
| `datastore_search?resource_id=&limit=&offset=&q=&filters=&fields=&sort=` | Filas de un recurso con `datastore_active: true` |
| `status_show` | Versión y extensiones del CKAN |

### curl

```bash
# Buscar datasets
curl "https://datos.gob.cl/api/3/action/package_search?q=transporte&rows=5"

# Datasets de un organismo
curl "https://datos.gob.cl/api/3/action/package_search?fq=organization:subsecretaria_de_economia&rows=20"

# Recursos de un dataset
curl "https://datos.gob.cl/api/3/action/package_show?id=registro-de-empresas-y-sociedades"

# Filas, con filtro exacto (filters es JSON urlencoded)
curl -G "https://datos.gob.cl/api/3/action/datastore_search" \
  --data-urlencode "resource_id=472de7b5-384f-452d-9da5-2928689d8f2f" \
  --data-urlencode 'filters={"Comuna Social":"PROVIDENCIA"}' \
  --data-urlencode "limit=5"
```

### Forma de la respuesta de `datastore_search`

```json
{"success":true,"result":{
  "resource_id":"fd2b91b0-...","limit":2,"total":12345,
  "records":[{"_id":1,"RUT":"76286049-K","Razon Social":"Servicios Digitales Enubis Cam limitada","Fecha de actuacion (1era firma)":"02-05-2013","Comuna Social":"MAIPU","Region Social":"13","Codigo de sociedad":"SRL","Tipo de actuacion":"CONSTITUCIÓN","Capital":"7000000", "...": "..."}],
  "fields":[{"id":"_id","type":"int"},{"id":"RUT","type":"text"}]
}}
```

## Datasets destacados (verificados)

| Dataset | `package` | Notas |
|---|---|---|
| Registro de Empresas y Sociedades (constituciones y modificaciones vía "Tu empresa en un día") | `registro-de-empresas-y-sociedades` | Un recurso por año (2013 a 2026). Con DataStore activo: 2013 (`fd2b91b0-eb8e-45f1-98d0-1f3316bb6468`), 2024 (`42ee8c8c-59cf-42e4-89af-ec19a87dbf8d`), 2025 (`71c8e355-226a-461e-809a-870c2275a178`) y 2026, con corte al 25-11-2026 (`472de7b5-384f-452d-9da5-2928689d8f2f`). Los años 2014-2023 son solo CSV. Campos: RUT, Razon Social, fechas, comuna y región tributaria y social, Codigo de sociedad (SpA, SRL, EIRL...), Tipo de actuacion, Capital |

Para buscar más: `package_search?q=<tema>` y quédate con los recursos que tengan `datastore_active: true`.

## Gotchas

- Los IDs de recursos cambian cuando el organismo vuelve a subir un archivo. Resuélvelos en runtime con `package_show`; no los dejes fijos en el código sin un fallback.
- `filters` hace match **exacto** y distingue mayúsculas (los datos suelen venir en MAYÚSCULAS).
- Los nombres de campo traen espacios y tildes (`"Fecha de actuacion (1era firma)"`); cítalos tal cual.
- Casi todos los campos vienen como `text`, incluidos montos y fechas. Castea tú (fechas en `dd-mm-aaaa`).
- `q` hace búsqueda full-text sobre la fila; útil para nombres propios, pobre para conceptos.
- Muchos `resources[].url` apuntan fuera (Google Sheets, sitios de ministerios), así que no siempre hay DataStore.
- Licencias variadas (algunas CC-NC). Revisa `license_id` si el uso es comercial.

## TypeScript mínimo

```ts
const CKAN = "https://datos.gob.cl/api/3/action";
async function ckan<T = any>(action: string, params: Record<string, unknown> = {}): Promise<T> {
  const qs = new URLSearchParams(
    Object.entries(params).map(([k, v]) => [k, typeof v === "object" ? JSON.stringify(v) : String(v)])
  );
  const r = await fetch(`${CKAN}/${action}?${qs}`);
  const j = await r.json();
  if (!j.success) throw new Error(j.error?.message ?? "CKAN error");
  return j.result;
}
// const res = await ckan("datastore_search", { resource_id: "472de7b5-384f-452d-9da5-2928689d8f2f", filters: { "Comuna Social": "PROVIDENCIA" }, limit: 10 });
```

## Ideas de agente

- Tool genérica `buscar_dataset` + `consultar_recurso` para que el agente "descubra" datos públicos en lenguaje natural (es lo que hace `mcp-datos-gob-cl`, ver `mcp-existentes.md`).
- "Empresas nuevas en mi comuna esta semana" con el Registro de Empresas 2026.
- Auditor de calidad: detectar datasets abandonados o rotos y proponer un arreglo (encaja con el track "agent-ready government").
