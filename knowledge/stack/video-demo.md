# Receta: video de respaldo de la demo (Playwright + ffmpeg)

Verificado el 4-dic-2026 **en la práctica** con `playwright@1.65.2` (Chromium ya descargado en esta máquina), ffmpeg 9.0 (Homebrew) y Next.js 16.5: el script graba a 1440x900, la conversión deja un mp4 H.264 `yuv420p` de 1440x900 y el cuadro extraído muestra la página. Documentación: `playwright.dev/docs/videos`.

**Cuándo:** apenas el camino de la demo funcione de punta a punta (antes de congelar, hora 18) y otra vez al cerrar. Es el plan B de PITCH.md si se cae internet, la API o el deploy. **Tiempo:** 15 min la primera vez, 3 min las siguientes.

## Pasos

```bash
pnpm add -D playwright
pnpm exec playwright install chromium      # solo si no está descargado (~150 MB)
echo ".hack/video-tmp/" >> .gitignore
```

`scripts/grabar-demo.mjs`:

```js
// Referencia para escribir desde cero el día del evento; no copiar tal cual.
// Uso: node scripts/grabar-demo.mjs [url]
import { chromium } from "playwright";

const URL = process.argv[2] ?? "http://127.0.0.1:3100";
const SIZE = { width: 1440, height: 900 };

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: SIZE,
  recordVideo: { dir: ".hack/video-tmp", size: SIZE }, // sin size, Playwright lo achica a un máximo de 800x800
  ...(process.env.DEMO_PASSWORD && { httpCredentials: { username: "demo", password: process.env.DEMO_PASSWORD } }),
});
const page = await context.newPage();
const pausa = (ms) => page.waitForTimeout(ms); // ritmo humano: el jurado tiene que alcanzar a leer

await page.goto(URL, { waitUntil: "networkidle" });
await pausa(2500);
// --- Camino de la demo: los mismos pasos y textos de PITCH.md ---
await page.getByRole("textbox", { name: "Pregunta" }).pressSequentially("¿Hay licitaciones de notebooks?", { delay: 40 });
await page.getByRole("button", { name: "Analizar" }).click();
await page.getByText("Respuesta").waitFor({ timeout: 90_000 }); // espera el resultado real, no un sleep fijo
await pausa(4000);
// ----------------------------------------------------------------
const video = page.video();
await context.close(); // el video se escribe recién al cerrar el contexto
await browser.close();
console.log(await video.path());
```

Grabar contra la **build de producción** (sin el indicador de desarrollo de Next, que aparece en la esquina si grabas contra `pnpm dev`), en un puerto aparte para no tocar el servidor de desarrollo:

```bash
NEXT_DIST_DIR=.next-verify pnpm build
NEXT_DIST_DIR=.next-verify nohup pnpm start -H 127.0.0.1 -p 3100 > /tmp/start.log 2>&1 &
P=$(node scripts/grabar-demo.mjs http://127.0.0.1:3100)
ffmpeg -y -i "$P" -c:v libx264 -pix_fmt yuv420p -crf 20 -preset veryfast -movflags +faststart -an .hack/demo-backup.mp4
lsof -ti:3100 | xargs kill
```

- Para la URL de Vercel: `DEMO_PASSWORD=<clave> node scripts/grabar-demo.mjs https://<proyecto>.vercel.app`.
- Recortar esperas: `ffmpeg -y -ss 3 -to 75 -i .hack/demo-backup.mp4 -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart .hack/demo-backup-corto.mp4`.
- `-pix_fmt yuv420p` y `+faststart` hacen que abra en QuickTime, Keynote, Chrome y celulares. `-an`: Playwright no graba audio.
- Commit del mp4 junto con `.hack/` (con `-crf 20`, 1-3 MB por minuto). Copia también uno al escritorio por si el repo no está a mano.

## Si la demo en vivo falla

1. Antes de subir: deja el video abierto y pausado en el primer cuadro: `open -a "QuickTime Player" .hack/demo-backup.mp4`.
2. Si algo falla (más de 10 s sin respuesta, error en pantalla, sin internet): no depures en el escenario. Di "les muestro la grabación de este mismo flujo", Cmd+Tab a QuickTime, pantalla completa (Cmd+Ctrl+F) y espacio para reproducir.
3. Narra encima con el mismo guion de PITCH.md; el video no tiene audio a propósito.
4. Si vuelve la conexión, ofrece la URL en vivo en las preguntas.

## Trampas

- Los datos del video tienen que ser los mismos de la demo en vivo: graba con los fixtures o datos reales que se van a mostrar.
- Sin API key, el agente corre en modo sesión (local). Graba con el camino que se va a presentar; si en el escenario corre con key, graba con key.
- Si el texto se ve chico, sube el tamaño en la app, no el `deviceScaleFactor`: el video sale del tamaño de `size`.
- pnpm 11+ puede cortar `pnpm add` con `ERR_PNPM_IGNORED_BUILDS` por otra dependencia (p. ej. `esbuild`); el paquete igual queda instalado. `pnpm approve-builds` para autorizarla.
- Graba de nuevo después de cada cambio visible del camino de la demo; un video viejo con otra pantalla resta más que no tenerlo.

## Cómo lo verifica el `verifier`

1. `ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,width,height,pix_fmt -show_entries format=duration -of compact .hack/demo-backup.mp4` → `h264`, `1440`, `900`, `yuv420p` y una duración razonable (30-120 s).
2. Extrae un cuadro del medio y uno del final (`ffmpeg -ss <s> -i .hack/demo-backup.mp4 -frames:v 1 .hack/shots/video-<s>.png`) y míralos: la pantalla correcta, el resultado del agente visible, sin errores ni el indicador de desarrollo.
3. Anota en `VERIFY.md` la ruta, la duración y el commit con que se grabó.
