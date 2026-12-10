# Otras fuentes: estadísticas, salud, educación, elecciones, identidad, trámites y geodatos

Verificado el 29-nov-2026 salvo lo marcado como [sin verificar].

| Fuente | Acceso | Formato | Estado |
|---|---|---|---|
| INE (INE.Stat SDMX) | Abierto | SDMX-JSON / XML | API verificada |
| DEIS / MINSAL | Descargas web | CSV/ZIP, tableros | Sin API; URLs exactas [sin verificar] |
| Farmacias de turno (MINSAL Farmanet) | Abierto | JSON | Verificado |
| MINEDUC datos abiertos | Descargas | RAR/ZIP con CSV | Verificado (sin API) |
| Servel | Descargas | XLSX/PDF | Sin API |
| SINCA (calidad del aire, MMA) | Abierto, no documentado | JSON | Verificado |
| Sismos (CSN vía api.xor.cl) | Abierto, no oficial | JSON | Verificado |
| ClaveÚnica | **Restringido** a instituciones | OIDC | Discovery verificado |
| ChileAtiende API (fichas de trámites) | **No acepta nuevas solicitudes** de token | JSON | Verificado |
| Geodatos DPA (MOP ArcGIS, BCN, IDE) | Abierto | ArcGIS REST / Shapefile | Verificado (MOP) |
| boostr.cl (feriados, regiones, etc.) | Abierto sin key (lo gratuito) | JSON | Verificado (feriados) |

---

## INE: INE.Stat (SDMX)

INE.Stat corre sobre la plataforma OECD.Stat y expone SDMX sin auth. Tiene 381 datasets (empleo ENE, remuneraciones IR, microemprendimiento EME, inflación...).

```bash
# Catálogo de datasets (XML con KeyFamily id + nombre en español)
curl "https://stat.ine.cl/RestSDMX/sdmx.ashx/GetDataStructure/ALL"
# Datos de un dataset (tasa de desocupación, ENE_TD)
curl "https://stat.ine.cl/SDMX-JSON/data/ENE_TD/all/all"
```

IDs útiles: `ENE_TD` (desocupación), `ENE_TO` (ocupación), `ENE_OCU_RAMA`, `ENE_FDT`, `IR_IR2016` (índice de remuneraciones), `IR_ICMO2016`, `EME_MICRO`.

Gotchas: SDMX-JSON trae `observations` con claves posicionales (`"0:0:1":[8.1,null]`) que hay que mapear con `structure.dimensions`. Usa una librería (`sdmx-json` o parseo manual) o pide CSV desde la UI. Censo 2024 y proyecciones de población: descargas en ine.gob.cl (XLSX) [sin verificar URL]. Existe un "INE Chile MCP server" mencionado en listados de MCP, sin repo confirmado [sin verificar].

## DEIS / MINSAL

- https://deis.minsal.cl → secciones "Datos abiertos" y "Tableros": defunciones, nacimientos, egresos hospitalarios, atenciones de urgencia (semanal), establecimientos de salud. Descargas CSV/ZIP; `repositoriodeis.minsal.cl` devuelve `403` a curl. Bájalo desde el navegador **antes** del evento [sin verificar URLs exactas].
- datos.gob.cl tiene unos 10 datasets de `ministerio_de_salud` (`package_search?q=organization:ministerio_de_salud`).

### Farmacias de turno (Farmanet), verificado

```bash
curl "https://midas.minsal.cl/farmacia_v2/WS/getLocalesTurnos.php"   # turnos de hoy, todo Chile
# [{"fecha":"2026-11-29","local_id":"17","fk_region":"6","fk_comuna":"69","local_nombre":"CRUZ VERDE","comuna_nombre":"QUILLOTA",
#   "local_direccion":"AVENIDA CHACABUCO 281","funcionamiento_hora_apertura":"09:00:00","funcionamiento_hora_cierre":"08:59:00","local_telefono":"...","local_lat":"...","local_lng":"...","funcionamiento_dia":"..."}]  (271 locales el 29-nov-2026)
# Todas las farmacias: https://midas.minsal.cl/farmacia_v2/WS/getLocales.php [sin verificar]
```

Gotchas: `content-type` `text/html` aunque el cuerpo sea JSON. `fk_region` y `fk_comuna` son IDs internos de MINSAL (no CUT). Las coordenadas a veces vienen vacías o con coma.

## MINEDUC: datosabiertos.mineduc.cl

Portal WordPress con más de 60 datasets (matrícula, rendimiento, asistencia, docentes, SEP, directorio de establecimientos, evaluación docente, becas de educación superior). **Sin API**: cada página enlaza RAR/ZIP con CSV y manual.

```bash
curl -O "https://datosabiertos.mineduc.cl/wp-content/uploads/2026/11/Directorio-EE-Oficial-2026.rar"   # directorio oficial 2026 (RBD, comuna, dependencia, lat/lon)
```

Gotchas: viene en **RAR** (`brew install unar`), CSV con `;` y latin-1 [sin verificar], y la clave del colegio es `RBD`. Para resultados SIMCE, revisa agenciaeducacion.cl (bases con solicitud) [sin verificar].

## Servel

- Sin API. Documentos en https://www.servel.cl/biblioteca-de-documentos/estadisticas/ y https://www.servel.cl/biblioteca-de-documentos/resultados-electorales-historicos/ (XLSX/PDF por elección). Resultados en vivo en `elecciones.servel.cl` (SPA con JSON interno, [sin verificar]).
- Padrón: publicado antes de cada elección, pero contiene datos personales (hubo polémica en 2022). **No lo uses** en una demo.

## SINCA: calidad del aire (MMA), no documentado

```bash
curl "https://sinca.mma.gob.cl/index.php/json/listadomapa2k19/"
# [{"nombre":"Alto Hospicio","key":"117","latitud":-20.29,"longitud":-70.10,"comuna":"Alto Hospicio","region":"Región de Tarapacá",
#   "realtime":[{"code":"PM25","name":"MP 2,5", "...": "..."}]}]
```

## Sismos (CSN vía xor.cl), no oficial

```bash
curl "https://api.xor.cl/sismo/recent"
# {"status_code":0,"events":[{"id":"395177","local_date":"2026-11-29 19:02:44","utc_date":"2026-11-29 22:02:44","latitude":-22.018,"longitude":-68.712,"depth":109,"magnitude":{"value":2.6,"measure_unit":"Mlv"},"geo_reference":"55 km al NE de Calama","url":"http://sismologia.cl/..."}]}
```

Fuente oficial: sismologia.cl (HTML). Respaldo: `https://api.boostr.cl` (sismos gratis).

## ClaveÚnica: cómo funciona para devs

- Es OpenID Connect estándar. Discovery verificado: `https://accounts.claveunica.gob.cl/openid/.well-known/openid-configuration` (authorize `https://accounts.claveunica.gob.cl/openid/authorize`, token `.../openid/token`, userinfo `.../openid/userinfo`, solo `response_type=code`).
- **Quién puede integrarla:** organismos de la Administración del Estado, que solicitan credenciales en el trámite "Solicitud Credenciales de Integración a ClaveÚnica" (portal CeroFilas, autenticado con ClaveÚnica). Reciben 3 pares `client_id`/`client_secret` (incluye sandbox). Los privados solo pueden integrarla con **convenio** y bajo los términos nuevos de nov-2025, que aún tienen alcance limitado. Guía: https://wikiguias.digital.gob.cl/Manuales/Integraci%C3%B3n_Clave%C3%9Anica
- **En el hackathon:** no podrás obtener credenciales reales. **Simula** el login con un mock OIDC (botón "Ingresar con ClaveÚnica" que devuelve un RUT de prueba) y cuéntalo en el pitch como "listo para integrar vía convenio".

## ChileAtiende: API de fichas de trámites

- Documentada en https://www.chileatiende.gob.cl/desarrolladores: `GET https://www.chileatiende.gob.cl/api/fichas?access_token=...&query=&maxResults=` · `/api/fichas/{fichaId}` · `/api/servicios` · `/api/servicios/{id}/fichas` · sucursales.
- **Bloqueada:** la página de token dice textual *"Por el momento, no se admiten nuevas solicitudes de códigos de acceso"*. Sin token responde `403`.
- Alternativa: las fichas son páginas públicas (`https://www.chileatiende.gob.cl/fichas/<id>-<slug>`). Extráelas con **Firecrawl** (sponsor) a markdown y arma un RAG de trámites. Términos de uso: se permite reutilizar el contenido citando la fuente con un link a chileatiende.gob.cl.

## Geodatos: regiones, provincias y comunas (DPA)

**Códigos:** usa el **CUT** (Código Único Territorial, Res. 1.115/2018 de Interior). Región 2 dígitos, provincia 3, comuna 5 (ej. `13101` Santiago, `13123` Providencia, `01101` Iquique). Son 16 regiones y 346 comunas (algunas capas omiten la Antártica). Ojo: SII, MINSAL y Mercado Público usan sus **propios** códigos de comuna.

### MOP: servicio ArcGIS REST de DPA (verificado, sin auth)

```bash
# Capas: 0 Entidades Rurales, 1 Comunas, 2 Provincias, 3 Regiones (campos CUT_REG, CUT_PROV, CUT_COM, REGION, PROVINCIA, COMUNA)
curl "https://rest-sit.mop.gob.cl/arcgis/rest/services/INTEROP/SERVICIO_DPA/MapServer/layers?f=json"
# Tabla de comunas sin geometría
curl -G "https://rest-sit.mop.gob.cl/arcgis/rest/services/INTEROP/SERVICIO_DPA/MapServer/1/query" \
  --data-urlencode "where=1=1" --data-urlencode "outFields=CUT_COM,COMUNA,PROVINCIA,REGION" \
  --data-urlencode "returnGeometry=false" --data-urlencode "f=json"
# GeoJSON de una comuna
curl -G ".../MapServer/1/query" --data-urlencode "where=CUT_COM='13123'" --data-urlencode "outFields=*" --data-urlencode "outSR=4326" --data-urlencode "f=geojson"
```

ArcGIS limita los registros por query (`maxRecordCount`, típicamente 1000 o 2000) [sin verificar el valor exacto]. Para 346 comunas alcanza; para geometrías pesadas pagina con `resultOffset`.

### Otras fuentes

- BCN Mapoteca (shapefiles de comunas, regiones, límites): https://www.bcn.cl/siit/mapas_vectoriales
- SUBDERE / IDE Chile, DPA oficial anual: https://www.ide.cl (geoportal y catálogo; los servicios WMS/WFS exactos están [sin verificar])
- Regiones y comunas JSON simples: `https://api.boostr.cl/geography/regions.json` (verificado; comunas en `.../regions/{id}/communes.json` [sin verificar])
- La API antigua `apis.digital.gob.cl/dpa` **no responde** (timeout).

## Feriados

```bash
curl https://api.boostr.cl/holidays.json   # verificado, sin key
```

`apis.digital.gob.cl/fl/feriados` no responde.

## Ideas de agente

- "Tu trámite en 3 pasos": RAG sobre fichas de ChileAtiende (Firecrawl) + mock de ClaveÚnica + derivación a la sucursal más cercana.
- Asistente de salud de barrio: farmacia de turno más cercana + calidad del aire + alerta de sismo.
- "Elige colegio": directorio MINEDUC + rendimiento + transporte (GTFS) por comuna.
- Dashboard de empleo regional con INE SDMX, explicado en lenguaje simple.
