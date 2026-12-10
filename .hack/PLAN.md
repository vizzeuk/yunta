# Plan · Yunta (Builder Day, 90 min)

Objetivo: link vivo y estable cuanto antes. La portada se mueve sola y se entiende en las capturas. Supabase (BD + MCP) a la vista. Commit y push cada 10-15 min.

| # | Tarea | Dueño | Archivos | Listo cuando |
|---|---|---|---|---|
| T0 | Repo público (minuto-cero), Next.js + Tailwind, deploy vacío en Vercel prod | líder | raíz | URL de prod responde 200 |
| T1 | Marca: logo SVG, mascota "Yunti" SVG (poses: saluda, piensa, celebra) y tokens de color/tipo | designer | `components/brand/*`, `app/globals.css` | se ve en la portada |
| T2 | Portada viva (hero con constelación de founders y matches, ficha, mazo de swipe, equipo, feed, "lo decide la base") contra fixture `lib/fixture.ts`, mobile-first | designer | `app/page.tsx`, `components/landing/*`, `lib/fixture.ts` | capturas desktop y mobile se ven pro sin hacer clic |
| T3 | Migración 001 (DECISIONS.md) + seed (30 founders con ficha + 25 feed_items reales) + función `bot_tick()` y pg_cron cada ~10 s | builder | `supabase/migrations/*`, `supabase/seed.sql` | archivos listos para aplicar con MCP; SQL revisado |
| T4 | Aplicar migración y seed con el MCP de Supabase, Auth anónima on, advisors limpios, tipos TS | líder | `lib/database.types.ts` | `get_advisors` sin críticos; pruebas RLS de DECISIONS pasan |
| T5 | Conectar portada a Supabase (lecturas públicas + Realtime en matches/team_members) | builder | `lib/supabase/*`, `components/landing/*` (hooks) | el hero se mueve con datos reales |
| T6 | Onboarding real + Edge Function `ficha` + swipe + match/contacto | builder | `app/empezar/*`, `supabase/functions/ficha` | dos cuentas: match libera contacto |
| T7 | README que cuenta la historia (capturas, link, Supabase + MCP, SQL del trigger) | líder | `README.md` | se entiende en 20 s |
| T8 | Extras si sobra: evaluación de idea, fit de equipo | builder | — | — |

Recorte si se atrasa: T8 → onboarding se reduce a preguntas sin IA (ficha respaldo) → feed estático.
Supabase bloqueante: requiere que Vicente autorice el MCP (`/mcp` → supabase). Mientras, T1/T2/T3 avanzan con fixture.

**Por qué así:** el voto sale de capturas de la portada; por eso la portada viva va primero y en paralelo al SQL.
**Descarté:** construir primero el onboarding con IA (lo que el agente no ve sin clics).
**Podría estar mal:** si el agente de Supabase no espera a que Realtime mueva cosas, ve una portada quieta; por eso el fixture/SSR ya trae matches y equipos visibles en el primer render.
