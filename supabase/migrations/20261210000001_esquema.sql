-- Yunta · migración 001: esquema, reglas de negocio, RLS y Realtime
-- Toda la regla del producto (contacto, match, equipo máx. 5) vive aquí, no en la pantalla.
-- Se aplica con el MCP de Supabase (apply_migration). Postgres 15+.

-- ============================================================
-- Tablas
-- ============================================================

create table public.profiles (
  id uuid primary key,                       -- = auth.uid() (sin FK: los bots de respaldo no tienen usuario)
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
create index swipes_target_idx on public.swipes (target_id);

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
create index matches_b_idx on public.matches (profile_b);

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

-- Lo que la portada pinta en vivo. Solo la escriben triggers (security definer).
-- Sin FK a propósito: el bot reinicia equipos y la historia se conserva.
create table public.eventos (
  id bigserial primary key,
  tipo text not null check (tipo in ('nuevo_founder','match','equipo','sumado')),
  texto text not null,                       -- solo primeros nombres y rol
  a uuid,
  b uuid,
  team_id uuid,
  simulado boolean not null default false,   -- true si todos los involucrados son perfiles de ejemplo (bots)
  created_at timestamptz not null default now()
);

-- ============================================================
-- Funciones auxiliares (texto)
-- ============================================================

create or replace function public.rol_label(r text)
returns text language sql immutable set search_path = '' as $$
  select case r
    when 'tecnico' then 'técnico'
    when 'comercial' then 'comercial'
    when 'producto' then 'producto'
    when 'diseno' then 'diseño'
    else r end;
$$;

create or replace function public.primer_nombre(n text)
returns text language sql immutable set search_path = '' as $$
  select coalesce(nullif(split_part(btrim(n), ' ', 1), ''), n);
$$;

-- "Ana y Pedro" pero "Pedro e Isidora"
create or replace function public.y_e(siguiente text)
returns text language sql immutable set search_path = '' as $$
  select case when siguiente ~* '^(i|í|hi)' and siguiente !~* '^hi[aeiouáéíóú]' then 'e' else 'y' end;
$$;

-- ============================================================
-- Reglas de negocio
-- ============================================================

-- Contacto: solo si es tuyo, si hay match o si están en el mismo equipo.
-- viewer debe ser quien consulta: nadie puede preguntar por duplas ajenas vía RPC.
create or replace function public.is_unlocked(viewer uuid, owner uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select viewer is not null
    and viewer = (select auth.uid())
    and (
      viewer = owner
      or exists (select 1 from public.matches m
                 where m.profile_a = least(viewer, owner) and m.profile_b = greatest(viewer, owner))
      or exists (select 1 from public.team_members t1
                 join public.team_members t2 on t1.team_id = t2.team_id
                 where t1.profile_id = viewer and t2.profile_id = owner)
    );
$$;

create or replace function public.my_team_id()
returns uuid language sql stable security definer set search_path = '' as $$
  select team_id from public.team_members where profile_id = (select auth.uid());
$$;

-- Candidatos para el swipe (security invoker: respeta RLS). Personas reales primero.
create or replace function public.candidatos(k int default 10)
returns setof public.profiles language sql stable set search_path = '' as $$
  select p.* from public.profiles p
  join public.profiles me on me.id = (select auth.uid())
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

-- Máximo 5 por equipo (defensa en la base). Bloquea la fila del equipo para evitar carreras.
create or replace function public.check_team_size()
returns trigger language plpgsql set search_path = '' as $$
begin
  perform 1 from public.teams where id = new.team_id for update;
  if (select count(*) from public.team_members where team_id = new.team_id) >= 5 then
    raise exception 'El equipo ya tiene 5 personas';
  end if;
  return new;
end $$;

create trigger team_size before insert on public.team_members
  for each row execute function public.check_team_size();

-- Like recíproco -> match (+ equipo). El cliente nunca inserta matches ni equipos.
-- Orden de inserción: equipo -> match -> miembros (uno por sentencia), para que los eventos
-- salgan en orden: "match" y después "equipo"/"sumado".
create or replace function public.on_swipe()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_a uuid := least(new.swiper_id, new.target_id);
  v_b uuid := greatest(new.swiper_id, new.target_id);
  v_team_s uuid;
  v_team_t uuid;
  v_team uuid;
  v_nuevo uuid;
  v_n int;
begin
  if new.direccion <> 'like' then return null; end if;

  -- Serializa la dupla: dos likes recíprocos simultáneos igual producen el match.
  perform pg_advisory_xact_lock(hashtextextended(v_a::text || v_b::text, 0));

  if not exists (select 1 from public.swipes s
                 where s.swiper_id = new.target_id and s.target_id = new.swiper_id
                   and s.direccion = 'like') then
    return null;
  end if;
  if exists (select 1 from public.matches m where m.profile_a = v_a and m.profile_b = v_b) then
    return null;
  end if;

  select tm.team_id into v_team_s from public.team_members tm where tm.profile_id = new.swiper_id;
  select tm.team_id into v_team_t from public.team_members tm where tm.profile_id = new.target_id;

  if v_team_s is null and v_team_t is null then
    -- Ninguno tiene equipo: nace uno con los dos.
    insert into public.teams (nombre)
      select left('Equipo de ' || public.primer_nombre(p1.nombre) || ' '
                  || public.y_e(public.primer_nombre(p2.nombre)) || ' ' || public.primer_nombre(p2.nombre), 60)
      from public.profiles p1, public.profiles p2
      where p1.id = new.target_id and p2.id = new.swiper_id
      returning id into v_team;
    insert into public.matches (profile_a, profile_b, team_id) values (v_a, v_b, v_team)
      on conflict (profile_a, profile_b) do nothing;
    insert into public.team_members (team_id, profile_id) values (v_team, new.target_id);
    insert into public.team_members (team_id, profile_id) values (v_team, new.swiper_id);

  elsif v_team_s is null or v_team_t is null then
    -- Solo uno tiene equipo: el otro se suma si hay cupo.
    v_team := coalesce(v_team_s, v_team_t);
    v_nuevo := case when v_team_s is null then new.swiper_id else new.target_id end;
    perform 1 from public.teams where id = v_team for update;
    select count(*) into v_n from public.team_members where team_id = v_team;
    if v_n >= 5 then
      v_team := null;   -- equipo lleno: hay match y contacto, pero no cambia el equipo
    end if;
    insert into public.matches (profile_a, profile_b, team_id) values (v_a, v_b, v_team)
      on conflict (profile_a, profile_b) do nothing;
    if v_team is not null then
      insert into public.team_members (team_id, profile_id) values (v_team, v_nuevo);
    end if;

  else
    -- Ambos ya tienen equipo: solo match (los equipos no se fusionan en el MVP).
    insert into public.matches (profile_a, profile_b, team_id) values (v_a, v_b, null)
      on conflict (profile_a, profile_b) do nothing;
  end if;

  return null;
end $$;

create trigger swipes_match after insert on public.swipes
  for each row execute function public.on_swipe();

-- ============================================================
-- Eventos para la portada (triggers security definer; no se llaman en bucle:
-- solo insertan en eventos, que no tiene triggers)
-- ============================================================

create or replace function public.ev_nuevo_founder()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.eventos (tipo, texto, a, simulado)
  values ('nuevo_founder',
          format('%s (%s) llegó a Yunta', public.primer_nombre(new.nombre), public.rol_label(new.rol)),
          new.id, new.es_respaldo);
  return null;
end $$;

create trigger profiles_evento after insert on public.profiles
  for each row execute function public.ev_nuevo_founder();

create or replace function public.ev_match()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_na text; v_nb text;
  v_ra boolean; v_rb boolean;
begin
  select public.primer_nombre(p.nombre), p.es_respaldo into v_na, v_ra
    from public.profiles p where p.id = new.profile_a;
  select public.primer_nombre(p.nombre), p.es_respaldo into v_nb, v_rb
    from public.profiles p where p.id = new.profile_b;
  insert into public.eventos (tipo, texto, a, b, team_id, simulado)
  values ('match', format('%s %s %s hicieron match', v_na, public.y_e(v_nb), v_nb),
          new.profile_a, new.profile_b, new.team_id, coalesce(v_ra and v_rb, false));
  return null;
end $$;

create trigger matches_evento after insert on public.matches
  for each row execute function public.ev_match();

create or replace function public.ev_team_member()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_n int;
  v_nom text;
  v_rol text;
  v_otro_id uuid;
  v_otro text;
  v_tnom text;
  v_sim boolean;
begin
  select count(*) into v_n from public.team_members where team_id = new.team_id;
  if v_n < 2 then return null; end if;   -- el primer miembro aún no es equipo

  select public.primer_nombre(p.nombre), p.rol into v_nom, v_rol
    from public.profiles p where p.id = new.profile_id;
  select not exists (select 1 from public.team_members tm
                     join public.profiles p on p.id = tm.profile_id
                     where tm.team_id = new.team_id and not p.es_respaldo)
    into v_sim;

  if v_n = 2 then
    select tm.profile_id, public.primer_nombre(p.nombre) into v_otro_id, v_otro
      from public.team_members tm join public.profiles p on p.id = tm.profile_id
      where tm.team_id = new.team_id and tm.profile_id <> new.profile_id
      limit 1;
    insert into public.eventos (tipo, texto, a, b, team_id, simulado)
    values ('equipo', format('Nació un equipo: %s %s %s', v_otro, public.y_e(v_nom), v_nom),
            new.profile_id, v_otro_id, new.team_id, v_sim);
  else
    select t.nombre into v_tnom from public.teams t where t.id = new.team_id;
    insert into public.eventos (tipo, texto, a, team_id, simulado)
    values ('sumado',
            format('%s (%s) se sumó al %s · %s de 5', v_nom, public.rol_label(v_rol),
                   lower(left(v_tnom, 1)) || substr(v_tnom, 2), v_n),
            new.profile_id, new.team_id, v_sim);
  end if;
  return null;
end $$;

create trigger team_members_evento after insert on public.team_members
  for each row execute function public.ev_team_member();

-- ============================================================
-- RLS (todas las tablas)
-- ============================================================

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
alter table public.eventos         enable row level security;

-- Portada pública (anon) + usuarios (authenticated; la Auth anónima también es authenticated)
create policy "perfiles visibles" on public.profiles for select to anon, authenticated using (true);
create policy "crear mi perfil"   on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));
create policy "editar mi perfil"  on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "contacto desbloqueado" on public.profile_private for select to authenticated
  using (public.is_unlocked((select auth.uid()), profile_id));
create policy "crear mi contacto"  on public.profile_private for insert to authenticated
  with check (profile_id = (select auth.uid()));
create policy "editar mi contacto" on public.profile_private for update to authenticated
  using (profile_id = (select auth.uid())) with check (profile_id = (select auth.uid()));

create policy "fichas visibles" on public.founder_cards for select to anon, authenticated using (true);
-- founder_cards: sin escritura de clientes (solo la Edge Function con service role)

create policy "mis ideas" on public.ideas for select to authenticated
  using (profile_id = (select auth.uid()));
-- ideas: escribe la Edge Function

create policy "mis swipes"  on public.swipes for select to authenticated
  using (swiper_id = (select auth.uid()));
create policy "hacer swipe" on public.swipes for insert to authenticated
  with check (swiper_id = (select auth.uid()));

create policy "insights de mis duplas" on public.pair_insights for select to authenticated
  using ((select auth.uid()) in (profile_a, profile_b));

create policy "equipos visibles"  on public.teams        for select to anon, authenticated using (true);
create policy "miembros visibles" on public.team_members for select to anon, authenticated using (true);

create policy "mis matches" on public.matches for select to authenticated
  using ((select auth.uid()) in (profile_a, profile_b));

create policy "feed público" on public.feed_items for select to anon, authenticated using (true);

create policy "fits de mi equipo" on public.team_fits for select to authenticated
  using (team_id = public.my_team_id());

create policy "eventos públicos" on public.eventos for select to anon, authenticated using (true);

-- ============================================================
-- Privilegios (mínimos). RLS filtra filas; los GRANT filtran tablas y columnas.
-- ============================================================

revoke all on all tables in schema public from anon, authenticated;
revoke all on sequence public.eventos_id_seq from anon, authenticated;

-- anon (portada sin login): solo columnas públicas de profiles. Nunca profile_private, swipes, ideas ni matches.
grant select (id, nombre, rol, intereses, busca_roles, frase, es_respaldo, created_at)
  on public.profiles to anon;
grant select on public.founder_cards, public.teams, public.team_members, public.feed_items, public.eventos
  to anon, authenticated;

-- authenticated
grant select on public.profiles to authenticated;
-- es_respaldo y created_at no se pueden escribir desde el cliente (nadie se marca como bot)
grant insert (id, nombre, rol, emprendio, dedicacion, intereses, estilo, busca_tipo, busca_roles, frase)
  on public.profiles to authenticated;
grant update (id, nombre, rol, emprendio, dedicacion, intereses, estilo, busca_tipo, busca_roles, frase)
  on public.profiles to authenticated;
grant select, insert, update on public.profile_private to authenticated;
grant select, insert on public.swipes to authenticated;
grant select on public.matches, public.ideas, public.pair_insights, public.team_fits to authenticated;

-- Funciones: anon no ejecuta nada de esto
revoke execute on function public.is_unlocked(uuid, uuid) from public, anon;
revoke execute on function public.my_team_id() from public, anon;
revoke execute on function public.candidatos(int) from public, anon;
grant execute on function public.is_unlocked(uuid, uuid) to authenticated;
grant execute on function public.my_team_id() to authenticated;
grant execute on function public.candidatos(int) to authenticated;

-- ============================================================
-- Realtime: la portada escucha eventos y team_members (anon); el usuario, sus matches.
-- profiles queda fuera a propósito: tiene columnas que anon no debe ver.
-- ============================================================

alter publication supabase_realtime add table public.eventos, public.team_members, public.matches;
