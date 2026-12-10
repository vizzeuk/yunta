# Transporte Santiago: GTFS DTPM, buses Red y Metro

Verificado el 29-nov-2026.

| Fuente | Qué | Acceso | Formato | Oficial |
|---|---|---|---|---|
| GTFS DTPM | Rutas, paradas, horarios y frecuencias de buses Red, **Metro**, EFE y bus al aeropuerto | Descarga directa, sin auth | ZIP GTFS (CSV) | Sí |
| Red `restservice_v2` | Recorrido de un servicio con paraderos y trazado | Abierto, sin auth | JSON | Semi (backend de red.cl, sin doc) |
| Red `predictorPlus` | **Próximos buses en un paradero** (tiempo real) | Token JWT público, embebido en red.cl | JSON | No documentado |
| Metro `estadoRedDetalle.php` | Estado por línea y estación (cierres, accesos) | Abierto | JSON | No documentado |
| GTFS-RT | Posiciones en tiempo real | [sin verificar] no se encontró feed público | — | — |

## 1. GTFS estático (DTPM)

- Página: https://www.dtpm.cl/index.php/gtfs-vigente
- ZIP vigente (29-nov-2026): `https://www.dtpm.cl/descargas/gtfs/GTFS_20261114_v2.zip` (12,8 MB comprimido, 70 MB descomprimido). `feed_version` `V171.20261114`, vigente del 14-11-2026 al 31-12-2026. **El nombre cambia con cada versión**: obtén el link actual leyendo la página (`grep -o '/descargas/gtfs/[^"]*\.zip'`).
- Archivos: `agency, routes, trips, stops, stop_times (51 MB), shapes (15 MB), calendar, calendar_dates, frequencies, levels, pathways, feed_info`.
- Agencias: `RM` Red Metropolitana de Movilidad (415 rutas), `M` Metro de Santiago (7 rutas), `MT` EFE Trenes, `BAA` Bus Aeropuerto.

```bash
curl -s https://www.dtpm.cl/index.php/gtfs-vigente | grep -oE '/descargas/gtfs/[^"]+\.zip' | head -1
curl -O https://www.dtpm.cl/descargas/gtfs/GTFS_20261114_v2.zip
```

Gotchas:
- `stop_id` = código de paradero que ve el usuario (`PA433`, `PD1641`). `stop_code` viene vacío. `stop_name` trae el código como prefijo (`"PD1641-Parada 7 / (M) Macul"`).
- Los buses se modelan sobre todo con **`frequencies.txt`** (headways), no solo con horarios fijos en `stop_times`.
- `service_id` toma valores como `L` (lunes a viernes) y `S` (sábado), entre otros.
- Para un agente, carga `stops` y `routes` a SQLite o DuckDB al iniciar (DuckDB lee CSV directo). No le pases `stop_times` al LLM.

## 2. Red: recorridos y paraderos (`restservice_v2`)

```bash
curl "https://www.red.cl/restservice_v2/rest/conocerecorrido?codsint=506"   # recorrido de un servicio
curl "https://www.red.cl/restservice_v2/rest/getparadas/all"                 # lista de códigos de paradero
```

`conocerecorrido` → `{"negocio":{nombre,color,...},"ida":{id,horarios[],paraderos[],path[],destino,itinerario},"regreso":{...}}`.

## 3. Red: ¿cuándo llega mi micro? (`predictorPlus`)

No hay API pública documentada. La web de red.cl usa un JWT que viene **embebido en base64 en el HTML** de la página "Cuándo llega". Funcionó el 29-nov-2026:

```bash
T=$(curl -s -A "Mozilla/5.0" https://www.red.cl/planifica-tu-viaje/cuando-llega/ \
    | grep -oE "\\\$jwt = '[^']+'" | sed "s/.*= '//;s/'//" | base64 -d)
curl -s -A "Mozilla/5.0" "https://www.red.cl/predictorPlus/prediccion?t=$T&codsimt=PA433&codser="
```

```json
{"fechaprediccion":"2026-11-29","horaprediccion":"20:09","nomett":"PARADA 1 / ESCUELA DE INGENIERÍA","paradero":"PA433",
 "respuestaParadero":"...","servicios":{"item":[
   {"servicio":"506","destino":"Peñalolén","codigorespuesta":"00","horaprediccionbus1":"Entre 14 Y 18 min","distanciabus1":"4960",
    "horaprediccionbus2":"...","distanciabus2":"5858","ppubus1":"<patente>","respuestaServicio":"...","color":"#0093B3"}]}}
```

- `codigorespuesta`: `00` con predicción; otros códigos indican "sin buses", "fuera de horario" o "parada inhabilitada" (lee `respuestaServicio`).
- Gotchas: **no oficial**, así que puede romperse o bloquearse. El token expira (el JWT trae `exp`): vuelve a scrapearlo si recibes un 500. Los endpoints antiguos `/predictor/prediccion` y `api.xor.cl/red/...` ya no responden. Ten un **modo demo con respuestas grabadas** por si falla en vivo.

```ts
async function redToken() {
  const html = await (await fetch("https://www.red.cl/planifica-tu-viaje/cuando-llega/", { headers: { "User-Agent": "Mozilla/5.0" } })).text();
  const b64 = html.match(/\$jwt = '([^']+)'/)?.[1];
  if (!b64) throw new Error("no jwt");
  return Buffer.from(b64, "base64").toString();
}
async function cuandoLlega(paradero: string) {
  const t = await redToken();
  const r = await fetch(`https://www.red.cl/predictorPlus/prediccion?t=${t}&codsimt=${paradero}&codser=`, { headers: { "User-Agent": "Mozilla/5.0" } });
  return r.json();
}
```

## 4. Metro de Santiago: estado de la red

```bash
curl https://www.metro.cl/api/estadoRedDetalle.php
# {"l1":{"estado":"1","mensaje":"U. Católica: acceso norte cerrado","mensaje_app":"Línea disponible","estaciones":[{"nombre":"San Pablo L1","codigo":"...", "estado":"..."}]}, "l2":{...}}
```

No documentado. `estado` `"1"` = operativa (los demás valores están [sin verificar]). Las rutas, estaciones y horarios de Metro están en el GTFS (agencia `M`). No hay API pública de afluencia ni de tiempos reales de trenes.

## Otras fuentes de movilidad (no probadas)

- Datos de viajes y validaciones bip!: DTPM publica matrices origen-destino y subidas por paradero en dtpm.cl (sección "Documentos/Datos") [sin verificar las URLs].
- GTFS de regiones: algunas ciudades publican en datos.gob.cl (`package_search?q=gtfs`).

## Ideas de agente

- "Asistente de viaje por WhatsApp o voz": "¿cuándo pasa la 506 por mi paradero?" → predictor + estado de Metro (encaja con ElevenLabs para voz).
- Accesibilidad: rutas con `wheelchair_boarding` y `pathways` del GTFS + alertas de accesos cerrados en Metro.
- Análisis de cobertura: comunas con menos frecuencia de buses (GTFS + polígonos DPA, ver `otros.md`).
