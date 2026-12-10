# Yunta · encuentra a tu yunta para construir

**En vivo:** https://yunta-rho.vercel.app

> La idea puede cambiar. Tu yunta, no.

En Chile, tu *yunta* es esa persona con la que haces todo. Yunta es el lugar donde los founders la encuentran: la IA entiende cómo trabajas, te muestra con quién podrías construir y, si los dos dicen que sí, **la base de datos** libera el contacto y arma el equipo (de 2 a 5). Después, un feed te trae las convocatorias, fondos, eventos y hackatones que calzan contigo y con tu equipo.

Construido en 90 minutos en el **Supabase Builder Day Santiago** (10-dic-2026).

## Qué ves al abrir la página

1. **Una constelación viva de founders.** Cada pocos segundos alguien da like, se dibuja un match y un equipo crece. No es una animación: es Postgres trabajando en tiempo real (un bot con `pg_cron` hace swipes y Realtime los pinta). La actividad de los bots va marcada como simulada.
2. **Tu ficha de founder,** armada por IA a partir de unas preguntas de un toque y una frase.
3. **El mazo:** por qué podrían construir juntos y dónde van a chocar.
4. **Match → contacto liberado → equipo de hasta 5.**
5. **El feed:** Corfo, Start-Up Chile, aceleradoras, hackatones y noticias, cada uno con "por qué te sirve".
6. **"Esto lo decide la base de datos":** el trigger y la política RLS reales, con contadores en vivo.

Pruébalo tú: **Crea tu ficha** → entra sin registro (Auth anónima) → haz swipe → los bots responden en segundos.

## Supabase de punta a punta

| Pieza | Para qué |
|---|---|
| **Postgres + RLS** | Toda tabla con RLS. Tu contacto (`profile_private`) solo lo lee quien hizo match contigo o está en tu equipo (`is_unlocked`). Los likes son privados. Nadie edita su propia ficha de IA. |
| **Triggers** | Un like recíproco crea el `match` y arma o completa el equipo; otro trigger impide un sexto integrante. La regla vive en la base, no en la pantalla. |
| **pg_cron** | `bot_tick()` cada 10 s: los founders de ejemplo hacen swipes y la portada nunca está quieta. |
| **Realtime** | `eventos`, `matches` y `team_members` llegan al instante a la portada y a tu celular. |
| **Auth anónima** | Entras y pruebas sin crear cuenta. |
| **Edge Functions** | `ficha`: arma la ficha de founder con Claude (con respaldo marcado si la IA falla). |

```sql
-- Like recíproco → match (+ equipo). Extracto de supabase/migrations/…_esquema.sql
if exists (select 1 from public.swipes s
           where s.swiper_id = new.target_id and s.target_id = new.swiper_id and s.direccion = 'like')
then insert into public.matches (profile_a, profile_b, team_id) values (a, b, t);
```

### Construido con el MCP de Supabase
Las migraciones (`supabase/migrations/`), el seed y la revisión de seguridad se aplicaron desde el agente con el **MCP de Supabase** (`apply_migration`, `execute_sql`, `get_advisors`). Los advisors señalaron funciones de trigger expuestas por RPC y se cerraron en `20261210000003_cierre_rpc.sql`.

## Stack
Next.js 16 · Tailwind · Supabase (Postgres, RLS, Realtime, Auth anónima, Edge Functions, pg_cron) · Claude · Vercel.

## Correrlo local
```bash
cp .env.example .env.local   # URL y publishable key de tu proyecto Supabase
pnpm install && pnpm dev
# Base: aplica supabase/migrations/* en orden y luego supabase/seed.sql
```

## Hacia dónde va
Hoy, una sala de founders. Mañana, cada hackathon y comunidad de Chile y LatAm, con un radar diario de convocatorias y equipos que se prueban en una hackathon antes de fundar juntos.
