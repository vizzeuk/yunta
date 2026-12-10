# Indicadores económicos: Banco Central (BDE), CMF y mindicador.cl

Verificado el 29-nov-2026.

| Fuente | Datos | Auth | Alta | Recomendación |
|---|---|---|---|---|
| **mindicador.cl** (no oficial) | UF, dólar, euro, UTM, IPC, IMACEC, TPM, cobre, desempleo, bitcoin | Ninguna | 0 min | **Usar por defecto** en la demo |
| **Banco Central BDE** | Miles de series (cuentas nacionales, tasas, tipo de cambio, IPC) | Token BDE | Inmediata (crear cuenta y habilitar API) | Si necesitas series raras o el respaldo oficial |
| **CMF API Bancos v3** | UF, UTM, dólar, euro, IPC, TMC, TIP, TAB; balances, resultados y fichas de bancos | `apikey` | Formulario, respuesta por correo (plazo [sin verificar]) | Solo si necesitas datos de bancos |

---

## 1. mindicador.cl

```bash
curl https://mindicador.cl/api                     # todos, último valor
curl https://mindicador.cl/api/uf                  # serie reciente (unos 30 valores)
curl https://mindicador.cl/api/uf/27-11-2026       # un día (dd-mm-aaaa)
curl https://mindicador.cl/api/dolar/2026          # año completo
```

Códigos: `uf`, `ivp`, `dolar`, `dolar_intercambio`, `euro`, `ipc`, `utm`, `imacec`, `tpm`, `libra_cobre`, `tasa_desempleo`, `bitcoin`.

```json
{"version":"1.7.0","autor":"mindicador.cl","codigo":"uf","nombre":"Unidad de fomento (UF)","unidad_medida":"Pesos",
 "serie":[{"fecha":"2026-11-27T03:00:00.000Z","valor":41419.22}]}
```

Gotchas: es un proyecto personal sin SLA, así que cachea. `fecha` va en UTC (03:00Z equivale a la medianoche de Chile). El dólar aparece con la **fecha del día hábil siguiente** (el 29-nov ya mostraba el valor del 30-nov). `ipc` es variación % mensual. Respaldo: `https://api.boostr.cl` (indicadores gratis, sin key).

```ts
const uf = (await (await fetch("https://mindicador.cl/api/uf")).json()).serie[0].valor as number;
```

## 2. Banco Central de Chile: API BDE (SieteRestWS)

- **Credencial:** crea una cuenta en la Base de Datos Estadísticos (https://si3.bcentral.cl/siete) → "Acceso a la API" (https://si3.bcentral.cl/estadisticas/Principal1/Web_Services/acceso_api.html), habilita el uso de API → copia el token desde "Mi Cuenta" > "Apikey Token". Según BCCh es *inmediato y gratuito*, sin aprobación. El token dura 1 año. También sirven usuario y clave (`user`, `pass`), aunque no se recomienda.
- **Límite:** hasta **5 códigos de serie distintos por segundo por cuenta**. Sin tope diario. El abuso se castiga con suspensión.
- Endpoint (verificado que responde): `https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx`
- Términos: se puede redistribuir citando al Banco Central de Chile.

```bash
TOKEN=$BCCH_TOKEN
# Serie (UF diaria) entre fechas
curl "https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx?token=$TOKEN&function=GetSeries&timeseries=F073.UFF.PRE.Z.D&firstdate=2026-11-01&lastdate=2026-11-29"
# Catálogo de series por frecuencia: DAILY | MONTHLY | QUARTERLY | ANNUAL
curl "https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx?token=$TOKEN&function=SearchSeries&frequency=MONTHLY"
```

| Serie | Código |
|---|---|
| UF | `F073.UFF.PRE.Z.D` |
| Dólar observado | `F073.TCO.PRE.Z.D` |
| UTM | `F073.UTR.PRE.Z.M` |
| IPC base 2023 (variación) | `F074.IPC.VAR.Z.EP23.C.M` |
| IPC base 2023 (índice) | `F074.IPC.IND.Z.EP23.C.M` |

(Las series IPC base 2018 ya no se actualizan.)

```json
{"Codigo":0,"Descripcion":"Success",
 "Series":{"descripEsp":"...","descripIng":"...","seriesId":"F073.UFF.PRE.Z.D",
   "Obs":[{"indexDateString":"01-11-2026","value":"41234.56","statusCode":"OK"}]},
 "SeriesInfos":[]}
// SearchSeries: datos en SeriesInfos[{seriesId,frequencyCode,spanishTitle,englishTitle,firstObservation,lastObservation,updatedAt,createdAt}]
// Error de credenciales: HTTP 200 con {"Codigo":-5,"Descripcion":"Invalid username or password"}
```

Gotchas: los errores vienen con **HTTP 200**, así que revisa `Codigo !== 0`. `value` es string y puede venir `"NaN"` en días sin dato. Charset ISO-8859-1. `indexDateString` va en `dd-mm-aaaa`. En Python existe `bcchapi`.

```ts
async function bcch(timeseries: string, firstdate?: string, lastdate?: string) {
  const qs = new URLSearchParams({ token: process.env.BCCH_TOKEN!, function: "GetSeries", timeseries,
    ...(firstdate && { firstdate }), ...(lastdate && { lastdate }) });
  const j = await (await fetch(`https://si3.bcentral.cl/SieteRestWS/SieteRestWS.ashx?${qs}`)).json();
  if (j.Codigo !== 0) throw new Error(j.Descripcion);
  return j.Series.Obs.filter((o: any) => o.value !== "NaN").map((o: any) => ({ date: o.indexDateString, value: Number(o.value) }));
}
```

## 3. CMF: API Bancos v3

- **Pedir API key:** formulario https://api.cmfchile.cl/api_cmf/contactanos.jsp → "Tipo de envío: Obtener una API Key". Pide nombre, apellido, RUT, empresa u organización, email y captcha. La key llega por correo; plazo [sin verificar]. **Pedirla antes del evento.**
- Base: `https://api.cmfchile.cl/api-sbifv3/recursos_api/` · query `?apikey=KEY&formato=json` (sin `formato` devuelve XML).
- Límites: no publicados.
- Docs: https://api.cmfchile.cl/documentacion/index.html

| Recurso | Patrones |
|---|---|
| `uf`, `utm`, `dolar`, `euro`, `ipc`, `tmc`, `tip`, `tab` (ver doc) | `<rec>` (hoy) · `<rec>/<aaaa>` · `<rec>/<aaaa>/<mm>` · `<rec>/<aaaa>/<mm>/dias/<dd>` · `<rec>/posteriores/...` · `<rec>/anteriores/...` · `<rec>/periodo/<aaaa>/<mm>/<aaaa2>/<mm2>` |
| Balances | `balances/<aaaa>/<mm>/instituciones` · `balances/<aaaa>/<mm>/instituciones/<codInst>` · `balances/<aaaa>/<mm>/cuentas/<codCuenta>/instituciones/<codInst>` |
| Fichas de bancos | `perfil/instituciones/<codInst>/<aaaa>/<mm>` · `integrantes/instituciones/<codInst>/anhos/<aaaa>/meses/<mm>/` · `accionistas/instituciones/<codInst>/anhos/<aaaa>/meses/<mm>/ficha` |

```bash
curl "https://api.cmfchile.cl/api-sbifv3/recursos_api/uf?apikey=$CMF_KEY&formato=json"
curl "https://api.cmfchile.cl/api-sbifv3/recursos_api/dolar/2026/11?apikey=$CMF_KEY&formato=json"
curl "https://api.cmfchile.cl/api-sbifv3/recursos_api/balances/2026/09/instituciones/012?apikey=$CMF_KEY&formato=json"
```

Respuesta: la doc solo muestra XML (`<IndicadoresFinancieros><UFs><UF><Valor>20.939,49</Valor><Fecha>2010-01-01</Fecha>`). En JSON se espera `{"UFs":[{"Valor":"41.433,00","Fecha":"2026-11-29"}]}` [sin verificar]. **`Valor` es un string con formato chileno** (punto de miles, coma decimal). Error de key verificado: HTTP 421 `{"CodigoHTTP":421,"CodigoError":91,"Mensaje":"API key no valida"}`.

Actualización: dólar, euro y TAB a diario (días hábiles); UF, UTM e IPC una vez al mes (cerca del día 9); balances, mensuales.

```ts
const clNum = (s: string) => Number(s.replace(/\./g, "").replace(",", "."));
const r = await fetch(`https://api.cmfchile.cl/api-sbifv3/recursos_api/uf?apikey=${process.env.CMF_KEY}&formato=json`);
const uf = clNum((await r.json()).UFs[0].Valor);
```

Sanciones de la CMF (resoluciones sancionatorias) no están en esta API. Están en Croma: `/cl/cmf/sanctions-search/v1`.

## Ideas de agente

- Tool `convertir(monto, de: "UF"|"UTM"|"USD", a: "CLP", fecha?)`, el bloque base de casi cualquier agente financiero o de compras públicas.
- "Explícame mi crédito hipotecario en UF" con proyección según la serie de IPC.
- Comparador de bancos (CMF balances + sanciones vía Croma).
