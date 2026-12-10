# Checklist antes del 5 de diciembre

Guarda todas las keys en un gestor de contraseñas o en `.env.local` fuera del repo. **Nunca las commitees ni las pegues en archivos de documentación.**

## Credenciales (por prioridad)

| # | Fuente | Dónde | Requisito | Demora | Variable sugerida |
|---|---|---|---|---|---|
| 1 | **Croma** (sponsor) | https://platform.usecroma.com/sign-up → crear organización → API key | Email | Inmediata | `CROMA_API_KEY` |
| 2 | **Mercado Público ticket** | https://api.mercadopublico.cl/modules/IniciarSesion.aspx | **ClaveÚnica** + RUT + email | Automática por correo; plazo no publicado. **Hazlo hoy** | `MERCADO_PUBLICO_TICKET` |
| 3 | **CMF API key** | https://api.cmfchile.cl/api_cmf/contactanos.jsp → "Obtener una API Key" | Nombre, RUT, organización, email, captcha | Por correo; plazo [sin verificar], puede tardar días. **Hazlo hoy** | `CMF_API_KEY` |
| 4 | **BCN Ley Chile API-KEY** | https://www.bcn.cl/leychile/consulta/legislacion_abierta_web_service (abrir en navegador) | Formulario | [sin verificar], puede tardar días. **Hazlo hoy** | `LEYCHILE_API_KEY` |
| 5 | **Banco Central BDE** | https://si3.bcentral.cl/siete → crear cuenta → "Acceso a la API" → habilitar → "Mi Cuenta" > "Apikey Token" | Email | Inmediata | `BCCH_TOKEN` |
| 6 | Pipeworx (opcional) | https://pipeworx.io/signup | Email | Inmediata | `PIPEWORX_API_KEY` |

No vale la pena intentarlo (restringido o cerrado): ClaveÚnica (solo instituciones o convenio), API ChileAtiende (no acepta nuevas solicitudes), Registro Civil e interoperabilidad del Estado (solo organismos).

## Verificación (un curl por key, 10 minutos)

```bash
# Croma
curl -s https://api.croma.run/cl/leychile/norms-search/v1 -H "Authorization: Bearer $CROMA_API_KEY" -H "Content-Type: application/json" -d '{"query":"teletrabajo","per_page":1}' | head -c 300
# Mercado Público
curl -s "https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json?estado=activas&ticket=$MERCADO_PUBLICO_TICKET" | head -c 200
# CMF
curl -s "https://api.cmfchile.cl/api-sbifv3/recursos_api/uf?apikey=$CMF_API_KEY&formato=json"
# BCCh
curl -s "https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx?token=$BCCH_TOKEN&function=GetSeries&timeseries=F073.UFF.PRE.Z.D&firstdate=2026-11-01" | head -c 300
```

## Datos para descargar antes (por si el wifi falla)

Los datos públicos no son "código de proyecto". Guárdalos en una carpeta `data/` local, fuera del repo de la hackathon.

| Archivo | Tamaño | Para qué |
|---|---|---|
| SII `PUB_NOMBRES_PJ.zip` (https://www.sii.cl/estadisticas/nominas/PUB_NOMBRES_PJ.zip) | 54 MB | RUT → razón social (3,45 millones de personas jurídicas) |
| SII `PUB_EMPRESAS_PJ_2025.zip`, `PUB_NOM_ACTECOS.zip`, `PUB_NOM_DIRECCIONES.zip` | 49 / 41 / 99 MB | Tamaño, rubro y dirección de empresas |
| GTFS DTPM (link vigente en https://www.dtpm.cl/index.php/gtfs-vigente) | 13 MB | Buses y Metro de Santiago |
| Mercado Público masivo `https://transparenciachc.blob.core.windows.net/lic-da/2026-10.zip` y `oc-da/2026-10.zip` | variable | Licitaciones y OC de un mes completo |
| Directorio MINEDUC 2026 (`Directorio-EE-Oficial-2026.rar`) | — | Colegios con RBD y coordenadas |
| Comunas DPA (query al MOP ArcGIS con `f=geojson`, ver `otros.md`) | pocos MB | Mapas por comuna |

## Herramientas a tener instaladas

- `duckdb` (lee CSV, TXT y ZIP descomprimidos al instante), `unar` (para los RAR de MINEDUC), `jq`.
- Node: `fast-xml-parser` (Ley Chile, Cámara, Senado), `@modelcontextprotocol/sdk`, `ai`.
- Firecrawl API key (sponsor), para fuentes sin API: ChileAtiende, Diario Oficial, Servel.

## Preguntas para la organización (día 1, primera hora)

1. ¿Se pueden usar MCP servers o templates open source de terceros (ej. `croma-chat-template`, `mcp-datos-gob-cl`) como dependencia?
2. ¿Croma entrega créditos extra a los participantes?
3. ¿Hay datasets o APIs exclusivas del evento para el track "Agent-ready government"?
