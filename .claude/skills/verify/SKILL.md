---
name: verify
description: Procedimiento para verificar que el proyecto funciona de verdad - detectar el stack, correr tipos, lint, build y tests, levantar la app y probar el flujo con Playwright o curl, y registrar el resultado en .hack/VERIFY.md. Lo usa el agente verifier; el líder puede usarlo antes de un deploy.
---

# Verificar

## 1. Detectar el stack
- `package.json` → Node. Gestor: `pnpm-lock.yaml` → pnpm, `bun.lock` → bun, si no npm.
- `pyproject.toml` o `requirements.txt` → Python.
- Mira los scripts disponibles antes de inventar comandos.

## 2. Chequeos estáticos (en este orden, para fallar rápido)

| Stack | Tipos | Lint | Tests | Build |
|---|---|---|---|---|
| Next.js / TS | `pnpm exec tsc --noEmit` | `pnpm lint` | `pnpm test` (si existe) | `NEXT_DIST_DIR=.next-verify pnpm build` |
| Python / FastAPI | `uv run pyright` o `mypy` (si está) | `uv run ruff check .` | `uv run pytest -q` | importar la app: `uv run python -c "import app.main"` |

Si un comando no existe en el proyecto, anótalo como "no aplica"; no lo instales salvo que sea trivial.

- **Lint es obligatorio** y un error de lint es FAIL (`rules-of-hooks` y `static-components` son bugs, no estilo). `next build` ya no corre lint: córrelo aparte.
- **El build nunca queda "no corrido".** Con el servidor de desarrollo arriba, compila en una carpeta aparte para no pisar `.next`: `NEXT_DIST_DIR=.next-verify pnpm build`, y borra `.next-verify` al terminar.

## 3. Probar de verdad

**Pruebas intensivas en tu propio servidor**, no en el de desarrollo (en el simulacro 4b el tráfico del verifier y del juez activó el límite de requests del dev y ensució las pruebas): reutiliza el build de `.next-verify`:
```bash
NEXT_DIST_DIR=.next-verify nohup pnpm exec next start -H 127.0.0.1 -p 3101 > /tmp/verify.log 2>&1 &
# ...pruebas contra http://127.0.0.1:3101...
lsof -ti:3101 | xargs kill
```
El juez usa el puerto 3102.


**API**: levanta el servidor en background, espera a que responda y prueba:
```bash
pnpm dev --port 3999 > /tmp/dev.log 2>&1 &
for i in $(seq 1 30); do curl -s -o /dev/null http://localhost:3999 && break; sleep 1; done
curl -s -w "\n%{http_code}\n" http://localhost:3999/api/<ruta>
```

**UI**: usa Playwright con un script corto en `/tmp` (no en el proyecto):
```js
// /tmp/check.mjs  →  node /tmp/check.mjs
import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await p.goto("http://localhost:3999/");
// ...completa el flujo del criterio de aceptación...
await p.screenshot({ path: ".hack/shots/T1-home.png", fullPage: true });
console.log(JSON.stringify({ errors }));
await b.close();
```
Si Playwright no está: `pnpm dlx playwright install chromium` una vez, o ejecuta con `npx -y playwright@latest`.
Errores de consola o de página cuentan como FAIL si afectan la demo.

**Agentes del producto**: además de las preguntas del guion, prueba **2 fuera del guion** que cambien los parámetros (otro día, otra comuna, una sin resultados, un producto que no existe). Lee la respuesta completa: cada título y cada frase debe calzar con lo que se preguntó, y si el agente amplió la búsqueda o usó el respaldo, debe decirlo. Prueba también el respaldo forzado. Un criterio sin probar no es PASS: anótalo como FAIL o "PASS parcial" y di qué falta.

## 4. Cerrar
- Mata los procesos que levantaste (`kill %1` o por puerto: `lsof -ti:3999 | xargs kill`).
- Escribe en `.hack/VERIFY.md` (formato en el agente verifier) y emite el evento `verify`.
