# Receta: deploy en Vercel con la CLI

Verificado el 4-dic-2026 con la documentación oficial (`vercel.com/docs/cli/deploy`, `/cli/env`, `/deployment-protection`, `/functions/limitations`) y la CLI `vercel@68.6.0`. El deploy real **no** se probó (requiere cuenta); el `proxy.ts` con clave sí se probó en local con Next 16.5.

**Cuándo:** primer deploy antes de la hora 6 y después en cada avance que funcione. **Tiempo:** 5 min el primero, 2 min los siguientes.

## Antes de empezar (una vez, lo hace Vicente)

- `vercel login` lo hace Vicente en su terminal. Los agentes no inician sesión.
- Usa la CLI al día: la de Homebrew o nvm puede estar atrasada (en esta máquina estaba la 65.14, sin `docs` ni varias opciones). `pnpm dlx vercel@latest <comando>` o `pnpm add -g vercel@latest`.
- `.gitignore` debe tener `.env*` (create-next-app ya lo trae) y `.vercel`. Nunca subas `.env.local` ni pegues claves en `vercel.json`.

## Pasos

```bash
# 1. Primer deploy: crea y enlaza el proyecto (preview). Imprime la URL en stdout.
vercel --yes

# 2. Variables de entorno (una por comando). Sin valor en la línea: la CLI lo pide o lo lee de stdin.
vercel env add ANTHROPIC_API_KEY --environment production,preview --sensitive
vercel env add MCP_TOKEN --environment production,preview --sensitive
vercel env add DEMO_PASSWORD --environment production --sensitive   # solo si la demo no debe ser pública
vercel env ls

# 3. Producción (la URL estable del pitch)
vercel --prod
```

- `vercel` = deploy **preview** (URL única por deploy, `<proyecto>-<hash>-<equipo>.vercel.app`). `vercel --prod` = **producción** (dominio estable `<proyecto>.vercel.app`).
- Con Standard Protection (disponible en todos los planes y lo habitual en proyectos nuevos) las previews quedan detrás de Vercel Authentication: solo las ve quien tenga cuenta en el equipo. Al jurado se le da la URL de **producción**. Revisa con `vercel project protection`.
- `echo valor | vercel env add ...` funciona, pero deja la clave en el historial del shell: no lo uses con secretos.
- `vercel env pull .env.local` trae las variables de desarrollo al local (las `--sensitive` no se pueden leer: quedan con un valor de relleno).

## URL para el pitch

```bash
vercel --prod > .hack/deploy-url.txt     # stdout es solo la URL del deploy
vercel ls --environment production       # deploys de producción, el más reciente arriba
vercel inspect <url>                     # estado y aliases de un deploy
```

La URL que se muestra es el alias de producción (`https://<proyecto>.vercel.app`), no la del deploy con hash: el alias apunta siempre al último `--prod`. Anótala en `PITCH.md`.

## Si la demo no debe ser pública

| Opción | Plan | Costo | Cuándo |
|---|---|---|---|
| **Clave en `proxy.ts`** (abajo) | Todos | Gratis | La opción por defecto: el jurado entra con usuario y clave |
| Password Protection de Vercel | Solo Pro | USD 20/mes por proyecto (`vercel project buy password-protection`) | No vale la pena para 24 h |
| Vercel Authentication en todo (`vercel project protection enable <proyecto> --sso`) | Todos | Gratis | Solo si nadie de fuera debe entrar: el jurado necesitaría cuenta en el equipo |

`proxy.ts` en la raíz (en Next 16 `middleware.ts` pasó a llamarse `proxy.ts` y la función `proxy`). Probado: sin clave 401, con clave 200.

```ts
// Referencia para escribir desde cero el día del evento; no copiar tal cual.
import { NextResponse, type NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  const clave = process.env.DEMO_PASSWORD;
  if (!clave) return NextResponse.next(); // sin variable (local), abierto
  const [tipo, valor] = (req.headers.get("authorization") ?? "").split(" ");
  if (tipo === "Basic" && valor && atob(valor).split(":")[1] === clave) return NextResponse.next();
  return new NextResponse("Clave requerida", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="demo"' } });
}

export const config = {
  // Todo menos assets y el endpoint MCP (tiene su propio token: ver mcp-server-ts.md).
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/mcp).*)"],
};
```

## Trampas

- **El modo sesión no corre en Vercel.** `claude -p` depende de la máquina de Vicente. En producción el producto necesita `ANTHROPIC_API_KEY`; sin ella, la ruta del LLM responde 503 con un mensaje claro (ver `knowledge/agentes/llm-modo-sesion.md`). Prueba la ruta con key en el deploy antes de presentarlo.
- **Cambiar una variable no cambia el deploy que ya existe.** Después de `vercel env add` o `update`, vuelve a desplegar (`vercel --prod`). Las `NEXT_PUBLIC_*` además se incrustan al compilar.
- **Tiempo máximo de función:** Hobby 300 s (por defecto y máximo); Pro hasta 800 s. En un route handler largo (agente con varios pasos): `export const maxDuration = 300;`. Pasado el tope, 504 `FUNCTION_INVOCATION_TIMEOUT`, aunque esté transmitiendo.
- **Sistema de archivos de solo lectura** (salvo `/tmp`, que se borra). SQLite o un JSON escrito en runtime no persisten en Vercel: usa Supabase (ver `supabase-rls.md`) o datos de solo lectura incluidos en el repo.
- **pnpm:** Vercel soporta pnpm 6 a 12 y lee el `lockfileVersion`. Si la instalación falla por versión, revisa el campo `packageManager` de `package.json`.
- `vercel deploy --temporary` publica **en producción y en público** sin cuenta. No lo uses: publicar es decisión de Vicente.
- Un deploy de producción es público salvo que actives la clave. Antes del primer `--prod`, `security` revisa que no haya secretos en el cliente (`NEXT_PUBLIC_*`).

## Cómo lo verifica el `verifier`

1. `curl -s -o /dev/null -w "%{http_code}" https://<proyecto>.vercel.app` → `200` (o `401` si hay `DEMO_PASSWORD`; con `-u demo:<clave>` → `200`).
2. Recorre el camino de la demo en la URL de producción con Playwright y deja captura en `.hack/shots/deploy-*.png`.
3. Llama a la ruta del LLM en producción: responde con datos reales, no 503 ni el respaldo.
4. `git grep -nE "sk-ant-|sb_secret_|service_role"` no encuentra nada y `git ls-files | grep -E "^\.env"` solo muestra `.env.example`.
