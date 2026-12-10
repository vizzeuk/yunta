-- Yunta · migración 002: el bot que mantiene viva la portada
-- Cada 10 s (pg_cron) un founder de ejemplo (es_respaldo = true) hace un swipe real en la base.
-- El trigger on_swipe hace el resto: match, equipo, "se sumó" y los eventos que pinta Realtime.
-- Todo lo que genera queda marcado: los perfiles son es_respaldo y los eventos simulado = true.

create or replace function public.bot_tick()
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_swiper uuid;
  v_target uuid;
  v_bot public.profiles%rowtype;
  v_bot_team uuid;
  v_cand uuid;
  v_team uuid;
  v_members uuid[];
  v_libres int;
begin
  -- 0. La tabla de eventos no crece sin límite.
  delete from public.eventos where id < (select max(id) - 2000 from public.eventos);

  -- 1. Si una persona real le dio like a un bot, el bot le responde (70 % like).
  --    Así quien prueba la app solo también ve un match. Una respuesta por tick.
  select s.swiper_id, s.target_id into v_swiper, v_target
  from public.swipes s
  join public.profiles t on t.id = s.target_id and t.es_respaldo
  join public.profiles h on h.id = s.swiper_id and not h.es_respaldo
  where s.direccion = 'like'
    and s.created_at < now() - interval '3 seconds'
    and not exists (select 1 from public.swipes r
                    where r.swiper_id = s.target_id and r.target_id = s.swiper_id)
  order by s.created_at
  limit 1;
  if found then
    insert into public.swipes (swiper_id, target_id, direccion)
    values (v_target, v_swiper, case when random() < 0.7 then 'like' else 'pass' end)
    on conflict do nothing;
  end if;

  -- 2. Si casi no quedan bots sin equipo, cada tanto se "reinicia" un equipo solo de bots
  --    (el más lleno y antiguo): se borran sus matches y swipes internos y el equipo.
  select count(*) into v_libres
  from public.profiles p
  where p.es_respaldo
    and not exists (select 1 from public.team_members tm where tm.profile_id = p.id);

  if v_libres < 4 and random() < 0.3 then
    select t.id into v_team
    from public.teams t
    where exists (select 1 from public.team_members tm where tm.team_id = t.id)
      and not exists (select 1 from public.team_members tm
                      join public.profiles p on p.id = tm.profile_id
                      where tm.team_id = t.id and not p.es_respaldo)
    order by (select count(*) from public.team_members tm where tm.team_id = t.id) desc,
             t.created_at asc
    limit 1;
    if found then
      select array_agg(tm.profile_id) into v_members
        from public.team_members tm where tm.team_id = v_team;
      delete from public.matches m
        where m.profile_a = any(v_members) and m.profile_b = any(v_members);
      delete from public.swipes s
        where s.swiper_id = any(v_members) and s.target_id = any(v_members);
      delete from public.teams where id = v_team;   -- cascade: team_members
    end if;
    return;
  end if;

  -- 3. La mitad de las veces, un bot responde a un like pendiente de otro bot (70 % like).
  if random() < 0.5 then
    select s.swiper_id, s.target_id into v_swiper, v_target
    from public.swipes s
    join public.profiles t on t.id = s.target_id and t.es_respaldo
    join public.profiles h on h.id = s.swiper_id and h.es_respaldo
    where s.direccion = 'like'
      and not exists (select 1 from public.swipes r
                      where r.swiper_id = s.target_id and r.target_id = s.swiper_id)
    order by random()
    limit 1;
    if found then
      insert into public.swipes (swiper_id, target_id, direccion)
      values (v_target, v_swiper, case when random() < 0.7 then 'like' else 'pass' end)
      on conflict do nothing;
      return;
    end if;
  end if;

  -- 4. Un bot con espacio (sin equipo o con equipo de menos de 5) hace swipe sobre
  --    un bot compatible: roles que se buscan, intereses en común y alguien que pueda sumarse.
  select p.* into v_bot
  from public.profiles p
  where p.es_respaldo
    and (select count(*) from public.team_members x
         where x.team_id = (select tm.team_id from public.team_members tm where tm.profile_id = p.id)) < 5
  order by random()
  limit 1;
  if not found then return; end if;

  select tm.team_id into v_bot_team from public.team_members tm where tm.profile_id = v_bot.id;

  select c.id into v_cand
  from public.profiles c
  left join public.team_members ct on ct.profile_id = c.id
  where c.es_respaldo
    and c.id <> v_bot.id
    and not exists (select 1 from public.swipes s where s.swiper_id = v_bot.id and s.target_id = c.id)
    and (v_bot_team is null or ct.team_id is distinct from v_bot_team)
    and (ct.team_id is null
         or (select count(*) from public.team_members x where x.team_id = ct.team_id) < 5)
  order by
    ( (c.rol = any(v_bot.busca_roles))::int * 2
    + (v_bot.rol = any(c.busca_roles))::int
    + cardinality(array(select unnest(c.intereses) intersect select unnest(v_bot.intereses)))
    + case when ct.team_id is null or v_bot_team is null then 2 else 0 end
    + random() * 3 ) desc
  limit 1;
  if not found then return; end if;

  insert into public.swipes (swiper_id, target_id, direccion)
  values (v_bot.id, v_cand, case when random() < 0.7 then 'like' else 'pass' end)
  on conflict do nothing;
end $$;

-- Nadie fuera del servidor puede llamar al bot por RPC.
revoke execute on function public.bot_tick() from public, anon, authenticated;

-- Cada 10 segundos. Para pausarlo: select cron.unschedule('yunta-bot');
create extension if not exists pg_cron;
select cron.schedule('yunta-bot', '10 seconds', 'select public.bot_tick()');
