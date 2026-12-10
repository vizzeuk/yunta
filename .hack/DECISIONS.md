# Decisiones

Estado: borrador de la preparación (10-dic-2026). Se aplica en el minuto 5 como migración, desde el chat, con el MCP de Supabase (`apply_migration`). Así queda en el repo y en los commits de la sesión.

## Stack
- Next.js (App Router, TypeScript), Tailwind y shadcn/ui. Deploy en Vercel.
- Supabase, región South America (São Paulo):
  - Auth anónima: entrar sin registro.
  - Postgres con RLS.
  - Realtime: matches, equipos y contador de la sala.
  - Edge Functions: los agentes de IA.
- LLM: Claude, llamado solo desde Edge Functions. `supabase/functions/_shared/llm.ts` cumple el papel de `lib/llm.ts`, con respaldo marcado (`fuente = 'respaldo'`) si falla. La key va como secreto de Supabase (`ANTHROPIC_API_KEY`) y nunca llega al navegador.
- Sin pgvector en el MVP: el ranking de candidatos usa reglas en SQL. pgvector y pg_cron quedan como visión.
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

## SQL (migración 001, se aplica en el minuto 5)

```sql
-- ===== Tablas =====
create table public.profiles (
  id uuid primary key,                       -- = auth.uid() (sin FK para poder sembrar perfiles de respaldo)
  nombre text not null check (char_length(nombre) between 1 and 40),   -- solo primer nombre
  rol text not null check (rol in ('tecnico','comercial','producto','diseno')),
  emprendio text not null check (emprendio in ('nunca','una','varias','ahora')),
  dedicacion text not null check (dedicacion in ('hackathon','part_time','full_time')),
  intereses text[] not null default '{}',
  estilo text not null check (estilo in ('rapido','planificar','depende')),
  busca_tipo text not null check (busca_tipo in ('cofounder','hackathon','sumarme')),
  busca_roles text[] not null default '{}',
  frase text not null check (char_length(frase) <= 280),
  es_respaldo boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.profile_private (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  link text check (link ~* '^https?://'),               -- LinkedIn o CV
  contacto text check (char_length(contacto) <= 120)    -- email, @ o WhatsApp
);

create table public.founder_cards (
  profile_id uuid primary key references public.profiles(id) on delete cascade,
  resumen text not null,
  superpoderes text[] not null default '{}',
  estilo text,
  busca text,
  alertas text[] not null default '{}',
  fuente text not null default 'ia' check (fuente in ('ia','respaldo')),
  updated_at timestamptz not null default now()
);

create table public.ideas (                             -- extra
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  texto text not null check (char_length(texto) <= 300),
  evaluacion jsonb,   -- {veredicto, fortalezas[], riesgos[], competidores[], primer_cliente, perfil_que_falta}
  fuente text check (fuente in ('ia','respaldo')),
  created_at timestamptz not null default now()
);

create table public.swipes (
  swiper_id uuid not null references public.profiles(id) on delete cascade,
  target_id uuid not null references public.profiles(id) on delete cascade,
  direccion text not null check (direccion in ('like','pass')),
  created_at timestamptz not null default now(),
  primary key (swiper_id, target_id),
  check (swiper_id <> target_id)
);

create table public.pair_insights (
  profile_a uuid not null references public.profiles(id) on delete cascade,
  profile_b uuid not null references public.profiles(id) on delete cascade,
  por_que text not null,
  choque text not null,
  fuente text not null default 'ia' check (fuente in ('ia','respaldo')),
  created_at timestamptz not null default now(),
  primary key (profile_a, profile_b),
  check (profile_a < profile_b)
);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) <= 60),
  created_at timestamptz not null default now()
);

create table public.team_members (
  team_id uuid not null references public.teams(id) on delete cascade,
  profile_id uuid not null unique references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (team_id, profile_id)
);

create table public.matches (
  id uuid primary key default gen_random_uuid(),
  profile_a uuid not null references public.profiles(id) on delete cascade,
  profile_b uuid not null references public.profiles(id) on delete cascade,
  team_id uuid references public.teams(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (profile_a, profile_b),
  check (profile_a < profile_b)
);

create table public.feed_items (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('noticia','convocatoria','fondo','evento','hackathon')),
  titulo text not null,
  organizacion text,
  url text not null unique,
  fecha_cierre date,
  tags text[] not null default '{}',
  resumen text,
  created_at timestamptz not null default now()
);

create table public.team_fits (                         -- extra
  team_id uuid not null references public.teams(id) on delete cascade,
  item_id uuid not null references public.feed_items(id) on delete cascade,
  razon text not null,
  created_at timestamptz not null default now(),
  primary key (team_id, item_id)
);

-- ===== Funciones =====
create or replace function public.is_unlocked(viewer uuid, owner uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select viewer = owner
    or exists (select 1 from public.matches m
               where m.profile_a = least(viewer, owner) and m.profile_b = greatest(viewer, owner))
    or exists (select 1 from public.team_members t1
               join public.team_members t2 on t1.team_id = t2.team_id
               where t1.profile_id = viewer and t2.profile_id = owner);
$$;

create or replace function public.my_team_id()
returns uuid language sql stable security definer set search_path = '' as $$
  select team_id from public.team_members where profile_id = auth.uid();
$$;

-- Candidatos para el swipe (security invoker: respeta RLS)
create or replace function public.candidatos(k int default 10)
returns setof public.profiles language sql stable set search_path = '' as $$
  select p.* from public.profiles p
  join public.profiles me on me.id = auth.uid()
  where p.id <> me.id
    and exists (select 1 from public.founder_cards c where c.profile_id = p.id)
    and not exists (select 1 from public.swipes s where s.swiper_id = me.id and s.target_id = p.id)
  order by
    ( (p.rol = any(me.busca_roles))::int
    + (me.rol = any(p.busca_roles))::int
    + cardinality(array(select unnest(p.intereses) intersect select unnest(me.intereses))) ) desc,
    p.es_respaldo asc,
    p.created_at desc
  limit k;
$$;

-- Máximo 5 por equipo (defensa en la base)
create or replace function public.check_team_size()
returns trigger language plpgsql set search_path = '' as $$
begin
  if (select count(*) from public.team_members where team_id = new.team_id) >= 5 then
    raise exception 'El equipo ya tiene 5 personas';
  end if;
  return new;
end $$;
create trigger team_size before insert on public.team_members
  for each row execute function public.check_team_size();

-- Like recíproco → match (+ equipo)
create or replace function public.on_swipe()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  a uuid := least(new.swiper_id, new.target_id);
  b uuid := greatest(new.swiper_id, new.target_id);
  team_s uuid; team_t uuid; t uuid; n int;
begin
  if new.direccion <> 'like' then return new; end if;
  if not exists (select 1 from public.swipes s
                 where s.swiper_id = new.target_id and s.target_id = new.swiper_id and s.direccion = 'like')
  then return new; end if;
  if exists (select 1 from public.matches m where m.profile_a = a and m.profile_b = b) then return new; end if;

  select team_id into team_s from public.team_members where profile_id = new.swiper_id;
  select team_id into team_t from public.team_members where profile_id = new.target_id;

  if team_s is null and team_t is null then
    insert into public.teams (nombre)
      select left('Equipo de ' || p1.nombre || ' y ' || p2.nombre, 60)
      from public.profiles p1, public.profiles p2
      where p1.id = new.swiper_id and p2.id = new.target_id
      returning id into t;
    insert into public.team_members (team_id, profile_id) values (t, new.swiper_id), (t, new.target_id);
  elsif team_s is null or team_t is null then
    t := coalesce(team_s, team_t);
    select count(*) into n from public.team_members where team_id = t;
    if n < 5 then
      insert into public.team_members (team_id, profile_id)
        values (t, case when team_s is null then new.swiper_id else new.target_id end);
    else
      t := null;
    end if;
  end if;  -- ambos con equipo: solo match

  insert into public.matches (profile_a, profile_b, team_id) values (a, b, t)
    on conflict (profile_a, profile_b) do nothing;
  return new;
end $$;
create trigger swipes_match after insert on public.swipes
  for each row execute function public.on_swipe();

-- ===== RLS (todas las tablas) =====
alter table public.profiles        enable row level security;
alter table public.profile_private enable row level security;
alter table public.founder_cards   enable row level security;
alter table public.ideas           enable row level security;
alter table public.swipes          enable row level security;
alter table public.pair_insights   enable row level security;
alter table public.teams           enable row level security;
alter table public.team_members    enable row level security;
alter table public.matches         enable row level security;
alter table public.feed_items      enable row level security;
alter table public.team_fits       enable row level security;

create policy "perfiles visibles" on public.profiles for select to authenticated using (true);
create policy "crear mi perfil"   on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy "editar mi perfil"  on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "contacto desbloqueado" on public.profile_private for select to authenticated
  using (public.is_unlocked((select auth.uid()), profile_id));
create policy "crear mi contacto"  on public.profile_private for insert to authenticated with check (profile_id = (select auth.uid()));
create policy "editar mi contacto" on public.profile_private for update to authenticated
  using (profile_id = (select auth.uid())) with check (profile_id = (select auth.uid()));

create policy "fichas visibles" on public.founder_cards for select to authenticated using (true);
-- founder_cards: sin escritura de clientes (solo la Edge Function con service role)

create policy "mis ideas" on public.ideas for select to authenticated using (profile_id = (select auth.uid()));
-- ideas: escribe la Edge Function

create policy "mis swipes"   on public.swipes for select to authenticated using (swiper_id = (select auth.uid()));
create policy "hacer swipe"  on public.swipes for insert to authenticated with check (swiper_id = (select auth.uid()));

create policy "insights de mis duplas" on public.pair_insights for select to authenticated
  using ((select auth.uid()) in (profile_a, profile_b));

create policy "equipos visibles"  on public.teams for select to authenticated using (true);
create policy "miembros visibles" on public.team_members for select to authenticated using (true);

create policy "mis matches" on public.matches for select to authenticated
  using ((select auth.uid()) in (profile_a, profile_b));

create policy "feed público" on public.feed_items for select to anon, authenticated using (true);

create policy "fits de mi equipo" on public.team_fits for select to authenticated
  using (team_id = public.my_team_id());

-- ===== Realtime =====
alter publication supabase_realtime add table public.matches, public.team_members, public.profiles;
```

## Edge Functions (todas verifican el JWT del usuario)
- `ficha`: POST `{ idea? }`. Lee el perfil y llama a la IA, que devuelve la ficha y, si viene la idea, su evaluación y lectura de mercado sin cifras. Escribe en `founder_cards` (y en `ideas`) con service role. Si falla, usa una plantilla armada con las respuestas y la marca `fuente = 'respaldo'`.
- `mazo`: POST `{}`. Llama a `candidatos(10)` y genera en **una sola llamada** a la IA el "por qué" y el "dónde chocan" de las duplas que falten. Los guarda en `pair_insights`. Si falla, usa un texto por reglas (roles complementarios e intereses en común) marcado como respaldo.
- `fit-equipo` (extra): las 3 convocatorias del feed con más tags en común con el equipo, más una línea de la IA. Las guarda en `team_fits`.

## Seed (se carga en la sesión)
- 6 perfiles de respaldo (`es_respaldo = true`), con su ficha y un contacto ficticio. En la interfaz llevan la etiqueta "perfil de ejemplo".
- 20 a 30 `feed_items` reales: Corfo, Start-Up Chile, aceleradoras, hackatones, eventos y noticias.

## Cómo se prueba la RLS (verifier)
1. `select tablename, rowsecurity from pg_tables where schemaname = 'public'` → todas en `true`.
2. Usuario A sin match con B: `select * from profile_private where profile_id = B` → vacío.
3. Like de A a B → no hay match. Like de B a A → aparece el match y el equipo, y A lee el contacto de B.
4. Insertar en `matches` o en `founder_cards` desde el cliente → error de RLS.
5. Sexta persona en un equipo → error "El equipo ya tiene 5 personas".
6. Advisors de seguridad del MCP de Supabase sin alertas críticas.

## Por qué así / Descarté / Podría estar mal
- **Por qué así:** toda la regla del producto (contacto, match, equipo y límite de 5) vive en Postgres. Eso hace lucir RLS y los triggers ante el equipo de Supabase, y la interfaz no puede saltársela.
- **Descarté:** pgvector para el ranking. Con unas 50 personas en la sala no cambia el resultado y suma una llamada de embeddings por persona, que depende del wifi.
- **Podría estar mal:** la regla de equipos con dos personas que ya tienen equipo (no se fusionan). Si en la demo dos equipos hacen match, lo notaríamos porque no pasa nada visible. Respaldo: mostrar igual "match" y el contacto liberado.
