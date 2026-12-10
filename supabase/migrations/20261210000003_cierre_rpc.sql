-- Advisors (0028/0029): las funciones de trigger y el bot no se llaman por la API.
revoke execute on function public.on_swipe(), public.ev_match(), public.ev_nuevo_founder(), public.ev_team_member(), public.check_team_size(), public.bot_tick() from public, anon, authenticated;
-- Ayudantes de RLS: solo usuarios con sesión (incluye la sesión anónima).
revoke execute on function public.is_unlocked(uuid, uuid), public.my_team_id() from public, anon;
grant execute on function public.is_unlocked(uuid, uuid), public.my_team_id() to authenticated;
