# Decisiones

Estado: borrador de la preparación (10-dic-2026). Se aplica en el minuto 5 como migración, desde el chat, con el MCP de Supabase (`apply_migration`). Así queda en el repo y en los commits de la sesión.

## Stack
- Next.js (App Router, TypeScript), Tailwind y shadcn/ui. Deploy en Vercel.
- Supabase, proyecto Yunta `qrdzifhrcfogjnbtsjts` (us-east-1, creado por Vicente):
  - Auth anónima: entrar sin registro.
  - Postgres con RLS.
  - Realtime: eventos de la portada, equipos (team_members) y mis matches.
  - Edge Functions: los agentes de IA.
- LLM: Claude, llamado solo desde Edge Functions. `supabase/functions/_shared/llm.ts` cumple el papel de `lib/llm.ts`, con respaldo marcado (`fuente = 'respaldo'`) si falla. La key va como secreto de Supabase (`ANTHROPIC_API_KEY`) y nunca llega al navegador.
- Sin pgvector en el MVP: el ranking de candidatos usa reglas en SQL. pgvector queda como visión. pg_cron sí se usa: mueve el bot de la portada cada 10 s.
- Puerto local: 3000.

## Conexión desde el chat (lo deja listo Vicente antes del evento)
- **MCP de Supabase** (oficial, remoto, con OAuth): `https://mcp.supabase.com/mcp`, sin `project_ref` hasta tener el proyecto. Después se acota con `?project_ref=<ref>`.
  - Sirve para aplicar migraciones, ejecutar SQL, revisar los advisors de seguridad (RLS), generar tipos y desplegar Edge Functions.
- **CLI de Supabase** 3.5.0 instalado. Falta `supabase login`.
- **Vercel CLI:** logueado. **gh:** logueado.

## Modelo de datos (entidad-relación)

```mermaid
erDiagram
  profiles ||--o| profile_private : "contacto (privado)"
  profiles ||--o| founder_cards : "ficha (IA)"
  profiles ||--o{ ideas : "extra"
  profiles ||--o{ swipes : "hace"
  profiles ||--o{ swipes : "recibe"
  profiles ||--o{ pair_insights : "por qué / choque"
  profiles ||--o{ matches : "a / b"
  profiles ||--o| team_members : "un equipo"
  teams ||--|{ team_members : "2 a 5"
  teams ||--o{ matches : "lo originó"
  teams ||--o{ team_fits : "extra"
  feed_items ||--o{ team_fits : ""
```

## Reglas de negocio que viven en la base
1. **Contacto:** solo lo ves si es tuyo, si hay match entre ustedes o si están en el mismo equipo (`is_unlocked`).
2. **Match:** se crea solo, con un trigger, cuando hay "like" en ambas direcciones. El cliente nunca inserta matches.
3. **Equipo al hacer match:**
   - Si ninguno tiene equipo, se crea uno con los dos.
   - Si solo uno tiene equipo y hay cupo, el otro se suma.
   - Si el equipo está lleno o ambos ya tienen equipo, hay match y contacto, pero no cambia ningún equipo.
4. **Máximo 5 por equipo** y un solo equipo por persona en el MVP.
5. Los "likes" son privados: nadie ve quién le dio like, solo los matches.
6. La ficha, las evaluaciones y los "por qué calzan" los escribe solo el agente (service role). Nadie infla su propia ficha.

## SQL y RLS (T3: archivos listos en `supabase/`)

Fuente de verdad: los archivos, no este documento.
- `supabase/migrations/20261210000001_esquema.sql`: tablas, reglas de negocio, eventos, RLS, privilegios y Realtime.
- `supabase/migrations/20261210000002_bot.sql`: `bot_tick()` y pg_cron cada 10 s.
- `supabase/seed.sql`: 60 founders de ejemplo con ficha, 25 ítems reales del feed y el arranque del bot.

Cambios respecto al borrador de la preparación:
1. **Portada pública sin login (rol `anon`).** Puede leer `profiles` **solo en estas columnas**: id, nombre, rol, intereses, busca_roles, frase, es_respaldo y created_at. También lee `founder_cards`, `teams`, `team_members`, `feed_items` y `eventos`. Nunca lee `profile_private`, `swipes`, `ideas`, `matches`, `pair_insights` ni `team_fits`: tiene `revoke` y no tiene política.
   - **Contrato para el front:** como anon, `profiles` se pide con columnas explícitas (`select('id,nombre,rol,intereses,busca_roles,frase,es_respaldo')`). `select('*')` como anon da *permission denied*. El usuario con Auth anónima es `authenticated` y sí puede usar `*`.
2. **Nueva tabla `eventos`** con id bigserial, tipo, texto, a, b, team_id, **simulado** y created_at. Los tipos son `nuevo_founder`, `match`, `equipo` y `sumado`. La escriben solo triggers security definer:
   - Al insertar en `profiles`: "Camila (técnico) llegó a Yunta".
   - Al insertar en `matches`: "Camila y Tomás hicieron match".
   - Al insertar el 2.º miembro en `team_members`: "Nació un equipo: Tomás y Camila".
   - Al insertar del 3.º al 5.º miembro: "Sofía (diseño) se sumó al equipo de Tomás y Camila · 3 de 5".
   - El texto usa solo primeros nombres y el rol. Usa "e" ante i/hi ("Pedro e Isidora").
   - `simulado = true` cuando todos los involucrados son perfiles de ejemplo: **la UI debe marcarlos discretamente**. Los eventos no tienen FK, así que la historia sobrevive a los reinicios del bot.
3. **`profiles.id` sigue sin FK** a `auth.users`, pero la política de insert exige `id = auth.uid()`. Además, `es_respaldo` y `created_at` **no tienen grant de insert ni de update** para el cliente: nadie puede marcarse como bot.
4. **`is_unlocked(viewer, owner)`** mantiene la firma, pero devuelve false si `viewer <> auth.uid()`. Así nadie puede averiguar por RPC si dos terceros hicieron match.
5. **`on_swipe`:**
   - Usa un advisory lock por dupla, para que dos likes recíprocos simultáneos igual generen el match.
   - Inserta en este orden: equipo, match y miembros (uno por sentencia). Así los eventos salen como "match" y después "equipo".
   - `check_team_size` bloquea la fila del equipo para evitar carreras.
6. **Privilegios mínimos:** `revoke all` a anon y authenticated, y después grants explícitos por tabla y columna. Anon no ejecuta `is_unlocked`, `my_team_id` ni `candidatos`. Nadie fuera del servidor ejecuta `bot_tick`.
7. **Realtime:** la publicación incluye `eventos`, `team_members` y `matches`. **`profiles` sale de la publicación** porque tiene columnas que anon no debe ver. El contador de llegadas se arma con los eventos `nuevo_founder`.
8. **Bot (`bot_tick`, cada 10 s con pg_cron), en cada tick:**
   - Si una persona real le dio like a un bot hace más de 3 s, el bot le responde (70 % like). Así quien prueba solo también ve un match en unos 10 a 20 s.
   - Si quedan menos de 4 bots sin equipo, con un 30 % de probabilidad reinicia el equipo **solo de bots** más lleno y antiguo: borra sus matches y swipes internos y el equipo.
   - Si no, el 50 % de las veces un bot responde a un like pendiente de otro bot (70 % like).
   - El resto de las veces, un bot con cupo hace swipe (70 % like) sobre otro compatible: roles que se buscan, intereses en común y prioridad a quien puede sumarse.
   - Mantiene `eventos` en unas 2.000 filas.
   - El ritmo esperado es de 2 a 3 matches por minuto, con equipos que crecen hasta 5.
   - Los equipos con una persona real nunca se reinician.
   - Para pausarlo: `select cron.unschedule('yunta-bot');`.

Funciones públicas para el front:
- `candidatos(k)`: solo authenticated; muestra primero a las personas reales.
- `my_team_id()`: solo authenticated.
- `rol_label(text)`: técnico, comercial, producto o diseño.
- `primer_nombre(text)` y `y_e(text)`: funciones de texto.

## Edge Functions (todas verifican el JWT del usuario)
- `ficha`: POST `{ idea? }`. Lee el perfil y llama a la IA, que devuelve la ficha y, si viene la idea, su evaluación y lectura de mercado sin cifras. Escribe en `founder_cards` (y en `ideas`) con service role. Si falla, usa una plantilla armada con las respuestas y la marca `fuente = 'respaldo'`.
- `mazo`: POST `{}`. Llama a `candidatos(10)` y genera en **una sola llamada** a la IA el "por qué" y el "dónde chocan" de las duplas que falten. Los guarda en `pair_insights`. Si falla, usa un texto por reglas (roles complementarios e intereses en común) marcado como respaldo.
- `fit-equipo` (extra): las 3 convocatorias del feed con más tags en común con el equipo, más una línea de la IA. Las guarda en `team_fits`.

## Seed (`supabase/seed.sql`, se carga en la sesión)
- **60 founders de ejemplo** (`es_respaldo = true`), con ids `md5('yunta-bot-N')::uuid`, generados por reglas y sin LLM.
  - Tienen nombres chilenos ficticios y combinaciones variadas de rol, intereses, estilo y dedicación.
  - Su ficha (`fuente = 'respaldo'`) se arma con plantillas.
  - Su contacto dice "Perfil de ejemplo: no tiene contacto real".
  - En la interfaz llevan la etiqueta "perfil de ejemplo".
- **25 `feed_items` reales** con la página oficial de cada programa: Start-Up Chile, Corfo, Sercotec, ANID, YC, 500 Global, Techstars, Google for Startups, Endeavor, AWS Activate, NVIDIA Inception, Microsoft for Startups, EtMday, Devpost, MLH, lablab.ai, ETHGlobal, Kaggle, Supabase Launch Week y noticias de IA y de ecosistema.
  - `fecha_cierre` queda en null en todos, porque no hay fechas verificadas. Si alguien verifica una fecha de cierre, se actualiza con `update ... set fecha_cierre`.
  - Los `tags` usan el mismo vocabulario que `profiles.intereses`, más el alcance (chile, latam, global) y el rol.
- **Arranque:** 200 ticks del bot y la historia de `eventos` repartida en los últimos ~30 minutos, para que la portada nazca con matches y equipos.

## Por qué así / Descarté / Podría estar mal
- **Por qué así:** toda la regla del producto (contacto, match, equipo y límite de 5) vive en Postgres. Eso hace lucir RLS y los triggers ante el equipo de Supabase, y la interfaz no puede saltársela.
- **Descarté:** pgvector para el ranking. Con unas 50 personas en la sala no cambia el resultado y suma una llamada de embeddings por persona, que depende del wifi.
- **Podría estar mal:** la regla de equipos con dos personas que ya tienen equipo (no se fusionan). Si en la demo dos equipos hacen match, lo notaríamos porque no pasa nada visible. Respaldo: mostrar igual "match" y el contacto liberado.
Deploy: https://yunta-rho.vercel.app (Vercel proyecto yunta, auto-deploy desde main)
Repo: https://github.com/vizzeuk/yunta (rama local evento → main)

## Cómo aplicar con el MCP

Orden exacto (T4, líder):
1. `apply_migration` con el nombre `esquema` y el contenido de `supabase/migrations/20261210000001_esquema.sql`.
2. `apply_migration` con el nombre `bot` y el contenido de `supabase/migrations/20261210000002_bot.sql`. Crea pg_cron y agenda `yunta-bot` cada 10 s. Mientras no haya seed, el bot no hace nada.
3. `execute_sql` con el contenido de `supabase/seed.sql`.
   - Si el MCP no acepta todo de una vez, córrelo por bloques, en orden: perfiles, fichas, contacto, feed, el `do $$` de 200 ticks y el `update` de fechas.
4. En el dashboard, en **Authentication → Sign In / Providers**, activa **Allow anonymous sign-ins**.
5. Corre `get_advisors` (security) y las pruebas de abajo. Después, `generate_typescript_types` hacia `lib/database.types.ts`.

Chequeo rápido después del seed (debería dar unos 60 bots, 60 fichas y 25 ítems en el feed, varios equipos y eventos recientes):
```sql
select (select count(*) from public.profiles where es_respaldo) as bots,
       (select count(*) from public.founder_cards) as fichas,
       (select count(*) from public.feed_items) as feed,
       (select count(*) from public.teams) as equipos,
       (select count(*) from public.matches) as matches,
       (select count(*) from public.eventos) as eventos,
       (select jobname || ' ' || schedule from cron.job where jobname = 'yunta-bot') as cron;
select tipo, texto, simulado, created_at from public.eventos order by id desc limit 10;
```

### Pruebas de RLS (cada una es una llamada a `execute_sql`)
Las pruebas 2 a 6 terminan **siempre con un error a propósito**, para que la transacción se deshaga y no deje basura:
- `PASA …` significa que la prueba pasó.
- `FALLA …` dice qué se rompió.

**1. RLS activa en todas las tablas** (debe devolver 0 filas):
```sql
select tablename from pg_tables where schemaname = 'public' and not rowsecurity;
```

**2 y 3. Sin match no hay contacto. Un like no hace match. El like recíproco crea el match y el equipo, y libera el contacto:**
```sql
do $$
declare
  v_a uuid := '00000000-0000-4000-8000-00000000000a';
  v_b uuid := '00000000-0000-4000-8000-00000000000b';
  n int;
begin
  insert into public.profiles (id, nombre, rol, emprendio, dedicacion, estilo, busca_tipo, frase)
  values (v_a, 'PruebaA', 'tecnico', 'nunca', 'hackathon', 'rapido', 'hackathon', 'prueba'),
         (v_b, 'PruebaB', 'comercial', 'nunca', 'hackathon', 'rapido', 'hackathon', 'prueba');
  insert into public.profile_private (profile_id, link, contacto) values (v_b, 'https://example.com', 'b@example.com');

  set local role authenticated;
  perform set_config('request.jwt.claims', json_build_object('sub', v_a, 'role', 'authenticated')::text, true);
  select count(*) into n from public.profile_private where profile_id = v_b;
  if n <> 0 then raise exception 'FALLA prueba 2: A ve el contacto de B sin match'; end if;

  insert into public.swipes (swiper_id, target_id, direccion) values (v_a, v_b, 'like');
  select count(*) into n from public.matches where v_a in (profile_a, profile_b);
  if n <> 0 then raise exception 'FALLA prueba 3a: hubo match con un solo like'; end if;

  perform set_config('request.jwt.claims', json_build_object('sub', v_b, 'role', 'authenticated')::text, true);
  insert into public.swipes (swiper_id, target_id, direccion) values (v_b, v_a, 'like');

  perform set_config('request.jwt.claims', json_build_object('sub', v_a, 'role', 'authenticated')::text, true);
  select count(*) into n from public.matches where profile_a = least(v_a, v_b) and profile_b = greatest(v_a, v_b);
  if n <> 1 then raise exception 'FALLA prueba 3b: no apareció el match'; end if;
  select count(*) into n from public.team_members where profile_id in (v_a, v_b);
  if n <> 2 then raise exception 'FALLA prueba 3c: no se creó el equipo'; end if;
  select count(*) into n from public.profile_private where profile_id = v_b;
  if n <> 1 then raise exception 'FALLA prueba 3d: el match no liberó el contacto'; end if;
  select count(*) into n from public.eventos where tipo in ('match', 'equipo') and v_a in (a, b);
  if n <> 2 then raise exception 'FALLA prueba 3e: faltan los eventos de match y equipo'; end if;

  raise exception 'PASA pruebas 2 y 3 (error intencional: se deshace todo)';
end $$;
```

**4. El cliente no puede escribir lo que solo escribe el servidor.** Esto incluye matches, fichas, marcarse como bot, crear el perfil de otro y llamar al bot:
```sql
do $$
declare
  v_a uuid := '00000000-0000-4000-8000-00000000000a';
  v_b uuid := '00000000-0000-4000-8000-00000000000b';
begin
  insert into public.profiles (id, nombre, rol, emprendio, dedicacion, estilo, busca_tipo, frase)
  values (v_b, 'PruebaB', 'comercial', 'nunca', 'hackathon', 'rapido', 'hackathon', 'prueba');

  set local role authenticated;
  perform set_config('request.jwt.claims', json_build_object('sub', v_a, 'role', 'authenticated')::text, true);

  begin
    insert into public.matches (profile_a, profile_b) values (least(v_a, v_b), greatest(v_a, v_b));
    raise exception 'FALLA prueba 4a: el cliente insertó un match';
  exception when insufficient_privilege then null; end;

  begin
    insert into public.founder_cards (profile_id, resumen) values (v_a, 'me inflo la ficha');
    raise exception 'FALLA prueba 4b: el cliente escribió una ficha';
  exception when insufficient_privilege then null; end;

  begin
    insert into public.profiles (id, nombre, rol, emprendio, dedicacion, estilo, busca_tipo, frase, es_respaldo)
    values (v_a, 'PruebaA', 'tecnico', 'nunca', 'hackathon', 'rapido', 'hackathon', 'prueba', true);
    raise exception 'FALLA prueba 4c: el cliente se marcó como perfil de ejemplo';
  exception when insufficient_privilege then null; end;

  begin
    insert into public.profiles (id, nombre, rol, emprendio, dedicacion, estilo, busca_tipo, frase)
    values ('00000000-0000-4000-8000-0000000000ff', 'Otro', 'tecnico', 'nunca', 'hackathon', 'rapido', 'hackathon', 'prueba');
    raise exception 'FALLA prueba 4d: el cliente creó el perfil de otra persona';
  exception when insufficient_privilege then null; end;

  begin
    perform public.bot_tick();
    raise exception 'FALLA prueba 4e: el cliente pudo llamar al bot';
  exception when insufficient_privilege then null; end;

  raise exception 'PASA prueba 4 (error intencional: se deshace todo)';
end $$;
```

**5. La base rechaza a una sexta persona en un equipo:**
```sql
do $$
declare
  v_t uuid;
  i int;
begin
  insert into public.teams (nombre) values ('Equipo de prueba') returning id into v_t;
  for i in 1..6 loop
    insert into public.profiles (id, nombre, rol, emprendio, dedicacion, estilo, busca_tipo, frase)
    values (('00000000-0000-4000-8000-0000000001' || lpad(i::text, 2, '0'))::uuid, 'Prueba' || i,
            'tecnico', 'nunca', 'hackathon', 'rapido', 'hackathon', 'prueba');
  end loop;
  for i in 1..5 loop
    insert into public.team_members (team_id, profile_id)
    values (v_t, ('00000000-0000-4000-8000-0000000001' || lpad(i::text, 2, '0'))::uuid);
  end loop;
  begin
    insert into public.team_members (team_id, profile_id)
    values (v_t, '00000000-0000-4000-8000-000000000106');
    raise exception 'FALLA prueba 5: entró una sexta persona';
  exception when others then
    if sqlerrm <> 'El equipo ya tiene 5 personas' then raise; end if;
  end;
  raise exception 'PASA prueba 5 (error intencional: se deshace todo)';
end $$;
```

**6. La portada pública (anon) ve solo lo público:**
```sql
do $$
declare n int;
begin
  set local role anon;
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);

  select count(*) into n from (select id, nombre, rol, intereses, busca_roles, frase, es_respaldo from public.profiles) s;
  select count(*) into n from public.founder_cards;
  select count(*) into n from public.teams;
  select count(*) into n from public.team_members;
  select count(*) into n from public.feed_items;
  select count(*) into n from public.eventos;

  begin perform p.emprendio from public.profiles p limit 1;
    raise exception 'FALLA prueba 6a: anon ve columnas privadas de profiles';
  exception when insufficient_privilege then null; end;
  begin perform 1 from public.profile_private limit 1;
    raise exception 'FALLA prueba 6b: anon ve profile_private';
  exception when insufficient_privilege then null; end;
  begin perform 1 from public.swipes limit 1;
    raise exception 'FALLA prueba 6c: anon ve swipes';
  exception when insufficient_privilege then null; end;
  begin perform 1 from public.ideas limit 1;
    raise exception 'FALLA prueba 6d: anon ve ideas';
  exception when insufficient_privilege then null; end;
  begin perform 1 from public.matches limit 1;
    raise exception 'FALLA prueba 6e: anon ve matches';
  exception when insufficient_privilege then null; end;

  raise exception 'PASA prueba 6 (error intencional: se deshace todo)';
end $$;
```

**Además:** `get_advisors` de tipo `security`, sin alertas críticas. Las advertencias sobre funciones trigger `security definer` son esperables: no se pueden llamar por RPC.
