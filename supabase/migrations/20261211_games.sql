-- Run once in the BYJ Supabase project. Only the server's service role may
-- mutate game state. Clients never write scores or choose a user id.
create table public.byj_game_sessions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  id uuid not null unique default gen_random_uuid(),
  board jsonb not null default '["","","","","","","","",""]',
  version integer not null default 0,
  outcome text not null default 'playing' check (outcome in ('playing','win','loss','draw')),
  started_at timestamptz not null default now()
);
create table public.byj_game_results (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  outcome text not null check (outcome in ('win','loss','draw')),
  finished_at timestamptz not null default now()
);
create index byj_game_results_user_idx on public.byj_game_results(user_id);
alter table public.byj_game_sessions enable row level security;
alter table public.byj_game_results enable row level security;
revoke all on public.byj_game_sessions, public.byj_game_results from anon, authenticated;
grant all on public.byj_game_sessions, public.byj_game_results to service_role;

create function public.byj_start_game(p_user uuid) returns setof public.byj_game_sessions
language plpgsql security invoker set search_path = public as $$
begin
  return query insert into public.byj_game_sessions as s (user_id) values (p_user)
    on conflict (user_id) do update set id = gen_random_uuid(), board = '["","","","","","","","",""]', version = 0, outcome = 'playing', started_at = now()
    where s.started_at < now() - interval '10 seconds'
    returning *;
end; $$;
create function public.byj_commit_move(p_user uuid, p_id uuid, p_version integer, p_board jsonb, p_outcome text)
returns setof public.byj_game_sessions
language plpgsql security invoker set search_path = public as $$
declare s public.byj_game_sessions;
begin
  update public.byj_game_sessions set board = p_board, outcome = p_outcome, version = version + 1
    where user_id = p_user and id = p_id and version = p_version and outcome = 'playing'
      and started_at > now() - interval '30 minutes'
    returning * into s;
  if not found then return; end if;
  if p_outcome <> 'playing' then
    insert into public.byj_game_results(id,user_id,outcome) values(s.id,s.user_id,s.outcome);
  end if;
  return next s;
end; $$;
create function public.byj_leaderboard() returns table (alias text, points bigint, games bigint)
language sql stable security invoker set search_path = public as $$
  select 'BYJ-' || substr(md5(user_id::text),1,12) as alias,
    sum(case outcome when 'win' then 3 when 'draw' then 1 else 0 end)::bigint as points,
    count(*) as games
  from public.byj_game_results group by user_id
  order by points desc, games asc, alias asc limit 50;
$$;
revoke execute on function public.byj_start_game(uuid), public.byj_commit_move(uuid,uuid,integer,jsonb,text), public.byj_leaderboard() from public, anon, authenticated;
grant execute on function public.byj_start_game(uuid), public.byj_commit_move(uuid,uuid,integer,jsonb,text), public.byj_leaderboard() to service_role;
