# Receta: persistencia con Supabase y RLS (o algo más simple)

Verificado el 4-dic-2026. **Probado en local:** los helpers de `@supabase/ssr@0.12.7` y `@supabase/supabase-js@2.120.0` (copiados del ejemplo oficial `supabase/supabase/examples/auth/nextjs`) compilan con Next 16.5 y TypeScript; `node:sqlite` y `better-sqlite3@13.2.0` funcionan en un route handler de Next 16. **Solo desde la documentación** (`supabase.com/docs/guides/auth/server-side/nextjs`, `/api/api-keys`, `/database/postgres/row-level-security`): crear el proyecto, las políticas RLS y las claves; no se creó ningún proyecto.

## Primero: ¿hace falta?

| La demo necesita… | Usa | Tiempo |
|---|---|---|
| Datos fijos (catálogo, casos de ejemplo, fixtures) | Un JSON en el repo (`data/*.json`) importado desde el servidor | 2 min |
| Guardar cosas, solo en la máquina de la demo | `node:sqlite` (viene con Node 24, sin instalar nada) | 10 min |
| Guardar cosas **en el deploy de Vercel**, login de usuarios, o varios dispositivos | Supabase | 15-20 min |

En Vercel el disco es de solo lectura (salvo `/tmp`, que se borra): SQLite y JSON escritos en runtime **no** sirven ahí. Si el producto se presenta desde Vercel y escribe datos, es Supabase.

## Alternativa simple: SQLite local

```ts
// lib/db.ts — Referencia para escribir desde cero el día del evento; no copiar tal cual.
import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";

fs.mkdirSync("data", { recursive: true });
export const db = new DatabaseSync("data/app.db");
db.exec(`create table if not exists notas (
  id integer primary key autoincrement,
  texto text not null,
  creado text not null default (datetime('now'))
)`);
// Uso: db.prepare("insert into notas (texto) values (?)").run(texto)  — siempre con parámetros (?), nunca concatenando.
```

- Para que TypeScript conozca `node:sqlite`: `pnpm add -D @types/node@24` (create-next-app instala `@types/node@^20`, que no lo trae).
- Agrega `data/*.db` a `.gitignore`.
- `better-sqlite3` también funciona (`pnpm add better-sqlite3 && pnpm add -D @types/better-sqlite3`; la v13 trae binarios precompilados). Solo vale la pena si necesitas algo que `node:sqlite` no tenga.
- pnpm 11+ falla con `ERR_PNPM_IGNORED_BUILDS` cuando una dependencia nueva quiere correr scripts de instalación (pasó con `esbuild` al agregar `tsx`). El paquete igual queda instalado; para autorizar el script: `pnpm approve-builds`.

## Supabase en 15 minutos

### 1. Proyecto (lo hace Vicente; 2-3 min)

1. `https://database.new` → organización → nombre, contraseña de la base (guárdala en su gestor, no en el repo) y región **South America (São Paulo)**.
2. En **Project Settings → API Keys** copia la URL, la **publishable key** (`sb_publishable_...`) y, solo si hace falta escribir desde el servidor saltando RLS, la **secret key** (`sb_secret_...`).
3. Vicente las pega en `.env.local`; los agentes ven solo los nombres en `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=          # solo servidor; nunca con prefijo NEXT_PUBLIC_
```

| Clave | Rol en Postgres | ¿Salta RLS? | Dónde |
|---|---|---|---|
| Publishable (`sb_publishable_...`) | `anon` / `authenticated` | No | Navegador y servidor |
| Secret (`sb_secret_...`) | `service_role` | **Sí** | Solo servidor (route handlers, server actions) |
| Legacy `anon` / `service_role` (JWT) | Iguales a las de arriba | Igual | Evítalas en proyectos nuevos |

### 2. Paquetes y clientes

```bash
pnpm add @supabase/supabase-js @supabase/ssr server-only
```

Copia los tres archivos del ejemplo oficial (son la referencia vigente para Next 16):

```bash
B=https://raw.githubusercontent.com/supabase/supabase/master/examples/auth/nextjs
mkdir -p lib/supabase
curl -fsSL $B/lib/supabase/client.ts -o lib/supabase/client.ts   # createBrowserClient (componentes cliente)
curl -fsSL $B/lib/supabase/server.ts -o lib/supabase/server.ts   # createServerClient con cookies getAll/setAll
curl -fsSL $B/lib/supabase/proxy.ts  -o lib/supabase/proxy.ts    # updateSession: refresca la sesión con getClaims()
```

Solo si hay login, crea `proxy.ts` en la raíz que llame a `updateSession` (en Next 16 se llama `proxy.ts`, no `middleware.ts`). El `updateSession` del ejemplo **redirige a `/login`** a quien no tenga sesión: ajústalo o bórralo si la demo no tiene login. Si ya tienes un `proxy.ts` (p. ej. la clave de demo), combina ambos en una sola función.

Cliente con la secret key, solo servidor:

```ts
// lib/supabase/admin.ts — Referencia para escribir desde cero el día del evento; no copiar tal cual.
import "server-only"; // si alguien lo importa desde un componente cliente, el build falla
import { createClient } from "@supabase/supabase-js";

export const supabaseAdmin = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
```

### 3. Tabla y RLS (SQL Editor del dashboard)

Activa RLS en **toda** tabla de `public`, siempre. Con RLS activo y sin políticas, la publishable key no lee ni escribe nada.

**Demo de un solo usuario sin login** (lo más común en 24 h): el navegador solo lee; todo lo que escribe pasa por el servidor con validación zod.

```sql
create table public.analisis (
  id uuid primary key default gen_random_uuid(),
  titulo text not null check (char_length(titulo) <= 200),
  resultado jsonb not null,
  creado timestamptz not null default now()
);
alter table public.analisis enable row level security;

-- Lectura pública: solo si el dato puede ser público.
create policy "lectura publica" on public.analisis
for select to anon, authenticated using ( true );
-- Sin políticas de insert/update/delete: solo escribe el servidor con supabaseAdmin().
```

**Con login (cada usuario ve lo suyo):**

```sql
-- En el create table de arriba, agrega esta columna (si la tabla ya tiene filas, este not null falla):
-- user_id uuid not null default auth.uid() references auth.users (id),

create policy "ver lo propio" on public.analisis
for select to authenticated using ( (select auth.uid()) = user_id );
create policy "crear lo propio" on public.analisis
for insert to authenticated with check ( (select auth.uid()) = user_id );
create policy "editar lo propio" on public.analisis
for update to authenticated using ( (select auth.uid()) = user_id ) with check ( (select auth.uid()) = user_id );
create policy "borrar lo propio" on public.analisis
for delete to authenticated using ( (select auth.uid()) = user_id );
```

(`(select auth.uid())` en vez de `auth.uid()` es la recomendación oficial: se evalúa una vez por consulta.) Para el login de la demo, lo más rápido es email + contraseña con un usuario creado a mano en **Authentication → Users**.

## Trampas

- **Nunca la secret key (ni `service_role`) en el cliente** ni con prefijo `NEXT_PUBLIC_`. Supabase la rechaza desde un navegador (401 por User-Agent), pero eso no protege una clave filtrada.
- En el servidor, la identidad se verifica con `supabase.auth.getClaims()` (o `getUser()`), **nunca** con `getSession()`.
- No pongas código entre `createServerClient` y `getClaims()` en el proxy: el ejemplo oficial advierte que provoca cierres de sesión al azar.
- Con Fluid compute (Vercel) crea el cliente de Supabase **en cada request**; no lo guardes en una variable global.
- Una tabla nueva sin RLS queda abierta a cualquiera con la publishable key (que es pública). `security` lo revisa.
- Datos personales reales (RUT, nombres): mínimos y nunca en logs (Ley 19.628).

## Cómo lo verifica el `verifier`

1. En el SQL Editor: `select tablename, rowsecurity from pg_tables where schemaname = 'public';` → todas con `true`.
2. Con la publishable key desde fuera (curl a `$NEXT_PUBLIC_SUPABASE_URL/rest/v1/analisis` con el header `apikey`): leer funciona solo si hay política de lectura; un `POST` de inserción responde error de RLS.
3. `git grep -n "SUPABASE_SECRET_KEY"` solo aparece en archivos con `import "server-only"`; `pnpm build` pasa.
4. El camino de la demo guarda y vuelve a mostrar un registro en el deploy de Vercel (captura en `.hack/shots/`).
