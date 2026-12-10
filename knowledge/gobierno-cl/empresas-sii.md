# Empresas: SII, Registro de Empresas y Sociedades, Registro Civil

Verificado el 29-nov-2026.

**Resumen honesto:** el SII **no tiene API pública** para consultar contribuyentes. Las consultas web (situación tributaria de terceros, etc.) tienen captcha y sus términos prohíben automatizarlas. Lo que sí hay son **nóminas masivas descargables** (muy buenas) y el Registro de Empresas en datos.gob.cl. El Registro Civil no tiene API para terceros.

| Fuente | Qué | Acceso | Formato |
|---|---|---|---|
| SII: nóminas de personas jurídicas | **RUT y razón social de unos 3,45 millones de personas jurídicas**, subtipo y vigencia; empresas con tramo de ventas, trabajadores, región y rubro; actividades económicas; direcciones | Descarga directa, sin auth | ZIP con TXT tab-separated, latin-1 |
| SII: estadísticas | Agregados de empresas por rubro, región y tamaño | Descarga | XLSX/CSV |
| SII: doctrina (oficios, circulares, resoluciones, jurisprudencia) y avalúo por rol | — | Vía **Croma** (`/cl/sii/*`, `/cl/sii-mapas/property/v1`) | JSON |
| Registro de Empresas y Sociedades (RES) | Constituciones y modificaciones vía "Tu empresa en un día" | datos.gob.cl, con DataStore en algunos años | JSON/CSV |
| Mercado Público: proveedor | RUT → código de proveedor del Estado | Ticket | JSON (ver `mercado-publico.md`) |
| Registro Civil | Personas, vehículos (RNVM), certificados | **Restringido** (convenios Estado a Estado); certificados solo vía web con ClaveÚnica | — |

## 1. SII: nóminas (la joya escondida)

Página: https://www.sii.cl/sobre_el_sii/nominapersonasjuridicas.html · Descargas frecuentes: https://www.sii.cl/destacados/ogp/descargainfo_estadisticas.html

| Archivo | Tamaño ZIP | Contenido |
|---|---|---|
| `https://www.sii.cl/estadisticas/nominas/PUB_NOMBRES_PJ.zip` | 54 MB (214 MB TXT) | `RUT  DV  COD_SUBTIPO  RAZON_SOCIAL  FECHA_INICIO_VIG  FECHA_TG_VIG` (3.450.599 filas) + `CODIGO_TIPO_SUBTIPO_.txt` (211 = SRL, 212 = EIRL, 213 = SA cerrada...) |
| `https://www.sii.cl/estadisticas/nominas/PUB_EMPRESAS_PJ_2025.zip` | 49 MB | Empresas PJ año comercial 2025: tramo de ventas, n.º de trabajadores, región, comuna, rubro y actividad principal (columnas exactas [sin verificar]) |
| `https://www.sii.cl/estadisticas/nominas/PUB_EMPRESAS_PJ_2020_A_2024.zip` | — | Histórico |
| `https://www.sii.cl/estadisticas/nominas/PUB_NOM_ACTECOS.zip` | 41 MB | Actividades económicas por RUT |
| `https://www.sii.cl/estadisticas/nominas/PUB_NOM_DIRECCIONES.zip` | 99 MB | Direcciones por RUT |

Última actualización: 25-nov-2026 (header `Last-Modified`).

```bash
mkdir -p data/sii && cd data/sii
curl -A "Mozilla/5.0" -O https://www.sii.cl/estadisticas/nominas/PUB_NOMBRES_PJ.zip && unzip PUB_NOMBRES_PJ.zip
# DuckDB: RUT -> razón social en milisegundos
duckdb -c "CREATE TABLE pj AS SELECT * FROM read_csv('PUB_NOMBRES_PJ.txt', delim='\t', header=true, encoding='latin-1', all_varchar=true);
           SELECT * FROM pj WHERE RUT='76286049';"
```

Gotchas:
- **Encoding latin-1** y separador **tab**. El RUT viene sin DV en una columna y el DV en otra.
- Son solo **personas jurídicas**; no incluye personas naturales con giro.
- Contiene filas de prueba (`PRUEBA PJ LIMITADA`). Filtra.
- Descarga los archivos **antes del evento** (pesan; el wifi de un hackathon con 500 personas será lento). Los datos públicos no son "código de proyecto".

## 2. SII: lo que NO es público o no se debe automatizar

- "Consulta situación tributaria de terceros" (inicio de actividades, giros, timbraje): web con captcha, **sin API**. Hay librerías y servicios de terceros que la scrapean (boostr "Rutificador", de pago), fuera de los términos del SII.
- Datos de facturación electrónica, boletas y carpeta tributaria: requieren certificado digital o clave del contribuyente. Solo se puede actuar **en nombre de un usuario** (existen proyectos como `albertomarturelo/sii` para automatizar la propia cuenta). No sirve para consultar a terceros.
- Valores UF, UTM y dólar: el SII publica tablas HTML, pero usa mindicador o BCCh (ver `banco-central-cmf.md`).

## 3. Registro de Empresas y Sociedades (RES)

- Web: https://www.registrodeempresasysociedades.cl (búsqueda de empresas y certificados; captcha y ClaveÚnica en algunas consultas; sin API) [sin verificar en detalle].
- **Datos abiertos:** dataset `registro-de-empresas-y-sociedades` en datos.gob.cl. Un recurso por año 2013-2026; DataStore activo en 2013, 2024, 2025 y 2026. Detalles, IDs y ejemplo en `datos-gob.md`.
- Campos: `RUT`, `Razon Social`, `Fecha de actuacion (1era firma)`, `Fecha de registro (ultima firma)`, `Fecha de aprobacion x SII`, `Anio`, `Mes`, `Comuna Tributaria`, `Region Tributaria`, `Codigo de sociedad` (SpA, SRL, EIRL...), `Tipo de actuacion` (CONSTITUCIÓN, MODIFICACIÓN, DISOLUCIÓN...), `Capital`, `Comuna Social`, `Region Social`.
- Cubre **solo** las sociedades del régimen simplificado (no las constituidas por escritura en notaría y el Conservador).

```ts
const url = new URL("https://datos.gob.cl/api/3/action/datastore_search");
url.search = new URLSearchParams({ resource_id: "472de7b5-384f-452d-9da5-2928689d8f2f", filters: JSON.stringify({ RUT: "78325559-6" }) }).toString();
const { result } = await (await fetch(url)).json();   // result.records[0]
```

## 4. Registro Civil

- Sin API para terceros. La interoperabilidad (PISEE / Red de Interoperabilidad del Estado) es solo **entre organismos públicos** con convenio.
- Vehículos (RNVM), multas, revisión técnica y SOAP: no hay API abierta. Los servicios privados (boostr "Patentes", de pago, header `x-api-key`) los revenden. **Evítalos en el hackathon** por temas de datos personales.
- Si una idea necesita identidad de personas, simúlala con datos sintéticos y dilo explícitamente en el pitch.

## Ideas de agente

- "KYB instantáneo": RUT → razón social y tipo (SII nómina) → fecha de constitución y capital (RES) → ¿le vende al Estado? (Mercado Público) → sanciones CMF (Croma).
- Detector de empresas "de papel" que ganan licitaciones: constituidas hace menos de 3 meses, con capital bajo y OC grandes.
- Mapa de emprendimiento: constituciones por comuna y mes (RES 2024-2026) + polígonos DPA.
