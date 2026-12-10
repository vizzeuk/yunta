# Mercado Público / ChileCompra

Compras del Estado: licitaciones, órdenes de compra (OC), proveedores y organismos compradores. Es la fuente más útil para agentes de "transparencia del gasto" o "encuentra licitaciones para mi pyme".

Verificado el 29-nov-2026 con llamadas reales (marcado como [sin verificar] lo que no se probó).

## Resumen

| Ítem | Valor |
|---|---|
| API principal | `https://api.mercadopublico.cl/servicios/v1/publico/` (JSON, JSONP, XML) |
| API OCDS (sin ticket) | `https://apis.mercadopublico.cl/OCDS/data/` (JSON, estándar OCDS 1.1/1.2) |
| Descarga masiva (sin ticket) | `https://transparenciachc.blob.core.windows.net/lic-da/AAAA-MM.zip` (licitaciones) y `.../oc-da/AAAA-MM.zip` (OC), CSV en ZIP |
| Auth | `ticket` en query string (UUID) |
| Cómo obtener ticket | https://api.mercadopublico.cl/modules/IniciarSesion.aspx: aceptar términos, entrar con **ClaveÚnica**, llenar nombre, RUT y correo. El ticket llega por correo, generado automáticamente. Un ticket por persona |
| Tiempo | Automático según la doc; el plazo exacto no está publicado. **Pedirlo antes del evento** |
| Límite | **10.000 requests/día por ticket** (fijo). Monitorean por IP. **No permite peticiones simultáneas** |
| Ticket de demo público | `F8537A18-6766-4DEF-9E59-426B4FEE2844` (aparece en la doc oficial; funcionó el 29-nov-2026, pero lo comparte todo el mundo, así que espera errores 429) |
| Docs | https://www.chilecompra.cl/api/ · PDFs: `Documentacion-API-Mercado-Publico-Licitaciones.pdf`, `Documentacion-API-Mercado-Publico-oc.pdf`, `Documentacion_API_Compra_Agil.pdf` (links en esa página) |

## Endpoints (API con ticket)

| Recurso | URL | Parámetros |
|---|---|---|
| Licitaciones | `licitaciones.json` | `codigo` (ej. `1509-5-L114`) · `fecha` (`ddmmaaaa`) · `estado` · `CodigoOrganismo` · `CodigoProveedor` |
| Órdenes de compra | `ordenesdecompra.json` | `codigo` (ej. `2097-241-SE14`) · `fecha` · `estado` · `CodigoOrganismo` · `CodigoProveedor` |
| Buscar proveedor por RUT | `https://api.mercadopublico.cl/servicios/v1/Publico/Empresas/BuscarProveedor` | `rutempresaproveedor` (con puntos, guion y DV, ej. `70.017.820-k`) |
| Listar organismos compradores | `https://api.mercadopublico.cl/servicios/v1/Publico/Empresas/BuscarComprador` | solo `ticket` (devolvió 899 organismos) |

Valores de `estado`:
- Licitaciones: `activas`, `publicada`, `cerrada`, `desierta`, `adjudicada`, `revocada`, `suspendida`, `todos`.
- OC: `enviadaproveedor`, `aceptada`, `cancelada`, `recepcionconforme`, `pendienterecepcion`, `todos` (hay otros dos con typos en la doc oficial; no usarlos).

`CodigoEstado` numérico: `5` = Publicada (verificado). El resto (6 cerrada, 7 desierta, 8 adjudicada, 18 revocada, 19 suspendida) está [sin verificar]. Usa el campo de texto `Estado` del detalle.

### curl

```bash
T=$MERCADO_PUBLICO_TICKET   # o el ticket demo

# Licitaciones activas hoy (devolvió 4.941 el 29-nov-2026; solo trae código, nombre, estado y cierre)
curl "https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json?estado=activas&ticket=$T"

# Detalle de una licitación (comprador, fechas, ítems, montos, adjudicación)
curl "https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json?codigo=1000-27-LP26&ticket=$T"

# Licitaciones adjudicadas en una fecha
curl "https://api.mercadopublico.cl/servicios/v1/publico/licitaciones.json?fecha=27112026&estado=adjudicada&ticket=$T"

# OC del día (18.302 el 27-11-2026)
curl "https://api.mercadopublico.cl/servicios/v1/publico/ordenesdecompra.json?fecha=27112026&ticket=$T"

# RUT -> CodigoEmpresa de proveedor
curl "https://api.mercadopublico.cl/servicios/v1/Publico/Empresas/BuscarProveedor?rutempresaproveedor=70.017.820-k&ticket=$T"
```

### Forma de la respuesta

```json
// listado
{"Cantidad":4941,"FechaCreacion":"2026-11-29T23:06:45.56Z","Version":"v1",
 "Listado":[{"CodigoExterno":"1000-27-LP26","Nombre":"SERV. DE ASEO ...","CodigoEstado":5,"FechaCierre":"2026-12-07T15:00:00"}]}

// detalle (?codigo=): Listado[0] trae además
// Descripcion, Estado, Tipo ("LP"), Moneda, MontoEstimado, Comprador{CodigoOrganismo,NombreOrganismo,RutUnidad,NombreUnidad,ComunaUnidad,RegionUnidad,...},
// Fechas{FechaPublicacion,FechaCierre,FechaAdjudicacion,...}, Items{Cantidad,Listado[{CodigoProducto,Categoria,NombreProducto,Descripcion,UnidadMedida,Cantidad,Adjudicacion}]},
// Adjudicacion, CantidadReclamos, Contrato, Modalidad, ...

// BuscarProveedor
{"Cantidad":1,"FechaCreacion":"...","listaEmpresas":[{"CodigoEmpresa":"17793","NombreEmpresa":"Cámara de Comercio de Santiago A.G. (CCS)"}]}

// error de concurrencia (HTTP 429)
{"Codigo":10500,"Mensaje":"Lo sentimos. Hemos detectado que existen peticiones simultáneas."}
```

## API OCDS (sin ticket)

Verificada sin credenciales. Útil si el ticket no llega a tiempo.

```bash
# Lista de procesos de un año/mes, paginada: /listaAñoMes/{anio}/{mes}/{offset}/{limit}
curl "https://apis.mercadopublico.cl/OCDS/data/listaA%C3%B1oMes/2026/10/0/5"
# -> {"version":"1.2","pagination":{"offset":0,"limit":5,"total":10049},"data":[{"ocid":"ocds-70d2nz-2409-58-LE26","urlTender":"...","urlAward":"..."}]}

# Detalle tender (release OCDS completo)
curl "https://apis.mercadopublico.cl/OCDS/data/tender/2409-58-LE26"
# award: [sin verificar] probablemente https://apis.mercadopublico.cl/OCDS/data/award/{codigo}
```

Ojo: `urlTender` y `urlAward` del listado apuntan a `http://api.mercadopublico.cl/APISOCDS/...`, que no responde. Reescribe el host a `https://apis.mercadopublico.cl/OCDS/data/`.

## Descarga masiva (CSV)

- `https://transparenciachc.blob.core.windows.net/lic-da/2026-10.zip` trae `lic_2026-10.csv` (verificado).
- `https://transparenciachc.blob.core.windows.net/oc-da/2026-10.zip` (verificado que existe).
- Formato de mes de un dígito (`2026-9` o `2026-09`): [sin verificar]. Portal: https://datos-abiertos.chilecompra.cl/
- Los CSV usan `;` como separador y encoding latin-1/Windows-1252 [sin verificar]. Revisa con `file` y `head` antes de parsear.

## Gotchas

- **Serializa las llamadas.** Dos requests en paralelo con el mismo ticket dan `429` con código `10500`. Usa una cola con concurrencia 1 y unos 300-500 ms entre llamadas.
- El listado no trae montos ni comprador; necesitas una llamada por `codigo` (N+1). Cachea agresivamente (SQLite o JSON en disco).
- `fecha` va como `ddmmaaaa`, sin separadores.
- El RUT en `BuscarProveedor` va con puntos y guion. Normalízalo.
- `CodigoProveedor` y `CodigoOrganismo` son códigos internos de Mercado Público, no RUT. Primero resuelve RUT a código.
- Respuestas lentas (2-5 s). Para demos, precarga los datos.
- La API "Compra Ágil" tiene su propia doc PDF (ver docs); no está probada aquí.

## TypeScript mínimo

```ts
const BASE = "https://api.mercadopublico.cl/servicios/v1/publico";
const ticket = process.env.MERCADO_PUBLICO_TICKET!;
let chain = Promise.resolve();               // cola serial: la API rechaza concurrencia
function mp<T>(path: string, params: Record<string, string>): Promise<T> {
  const run = async () => {
    const qs = new URLSearchParams({ ...params, ticket });
    const r = await fetch(`${BASE}/${path}?${qs}`);
    if (r.status === 429) { await new Promise(s => setTimeout(s, 1500)); return run(); }
    if (!r.ok) throw new Error(`MP ${r.status}`);
    return r.json() as Promise<T>;
  };
  const p = chain.then(run); chain = p.then(() => {}, () => {}); return p;
}
// const { Listado } = await mp<any>("licitaciones.json", { codigo: "1000-27-LP26" });
```

## Ideas de agente

- "Radar de licitaciones": dado el rubro y la región de una pyme, filtra las activas, lee el detalle y resume requisitos y fechas de cierre.
- "¿A quién le compra el Estado?": RUT de empresa → código de proveedor → OC → total en UF (cruzar con mindicador).
- Detección de anomalías: tratos directos (`TD` en el código), montos altos y proveedores recién constituidos (cruzar con el Registro de Empresas en `empresas-sii.md`).
