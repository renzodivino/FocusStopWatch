-- ============================================================
-- Focus — Dashboard Gamificado
-- Schema de atividades, placar, conquistas e integrações
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- Atividades: toda ação pontuável, de qualquer origem
-- ------------------------------------------------------------
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null,             -- 'estudo' | 'dev' | 'corrida' | 'ciclismo' | 'xadrez' | ...
  source text not null,           -- 'manual' | 'strava' | 'chess_com' | 'lichess' | 'wakatime'
  value numeric not null,         -- unidade depende do 'type': minutos, km, nº de partidas...
  points integer not null default 0,
  occurred_at timestamptz not null default now(),
  external_id text,               -- id na origem, evita duplicar ao sincronizar de novo
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, source, external_id)
);

create index if not exists activities_user_occurred_idx
  on public.activities (user_id, occurred_at desc);

-- ------------------------------------------------------------
-- Placar consolidado por usuário
-- ------------------------------------------------------------
create table if not exists public.user_score (
  user_id uuid primary key references auth.users(id) on delete cascade,
  level integer not null default 1,
  xp integer not null default 0,
  total_points integer not null default 0,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_activity_date date,
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- Conquistas desbloqueadas
-- ------------------------------------------------------------
create table if not exists public.achievements (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null,              -- 'streak_7', 'streak_30', ...
  unlocked_at timestamptz not null default now(),
  primary key (user_id, key)
);

-- ------------------------------------------------------------
-- Integrações externas (tokens e identificadores de terceiros)
-- Tabela sensível: nenhuma policy de RLS é criada de propósito —
-- só a service role (usada pelas Edge Functions) deve acessar.
-- ------------------------------------------------------------
create table if not exists public.integrations (
  user_id uuid not null references auth.users(id) on delete cascade,
  provider text not null,         -- 'strava' | 'chess_com' | 'lichess' | 'wakatime'
  external_username text,         -- usado por provedores sem OAuth (chess.com, lichess)
  external_athlete_id text,       -- usado pelo Strava pra casar o webhook ao usuário
  access_token text,
  refresh_token text,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  primary key (user_id, provider)
);

create index if not exists integrations_provider_athlete_idx
  on public.integrations (provider, external_athlete_id);

-- ------------------------------------------------------------
-- RLS
-- ------------------------------------------------------------
alter table public.activities enable row level security;
alter table public.user_score enable row level security;
alter table public.achievements enable row level security;
alter table public.integrations enable row level security;

drop policy if exists "usuário vê suas atividades" on public.activities;
create policy "usuário vê suas atividades" on public.activities
  for select using (auth.uid() = user_id);

drop policy if exists "usuário insere suas próprias atividades" on public.activities;
create policy "usuário insere suas próprias atividades" on public.activities
  for insert with check (auth.uid() = user_id);

drop policy if exists "usuário vê seu placar" on public.user_score;
create policy "usuário vê seu placar" on public.user_score
  for select using (auth.uid() = user_id);

drop policy if exists "usuário vê suas conquistas" on public.achievements;
create policy "usuário vê suas conquistas" on public.achievements
  for select using (auth.uid() = user_id);

-- 'integrations' fica sem policy — só a service role (Edge Functions) lê/escreve.

-- ============================================================
-- Motor de pontuação: dispara a cada atividade nova
-- Ajuste os pesos de pontos e a curva de nível como quiser.
-- ============================================================
create or replace function public.handle_new_activity()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_points integer;
  v_last_date date;
  v_today date := (new.occurred_at at time zone 'utc')::date;
  v_new_streak integer;
begin
  -- 1. pontos por tipo de atividade
  v_points := case new.type
    when 'estudo'   then round(new.value / 5.0)   -- 1 ponto a cada 5 min
    when 'dev'      then round(new.value / 5.0)
    when 'corrida'  then round(new.value * 10)     -- 10 pontos por km
    when 'ciclismo' then round(new.value * 4)
    when 'xadrez'   then 15                        -- pontos fixos por partida
    else round(new.value / 5.0)
  end;

  update public.activities set points = v_points where id = new.id;

  -- 2. garante que existe uma linha de placar pro usuário
  insert into public.user_score (user_id)
    values (new.user_id)
    on conflict (user_id) do nothing;

  select last_activity_date into v_last_date
    from public.user_score where user_id = new.user_id;

  -- 3. streak: continua se a última atividade foi ontem, mantém se foi hoje, reseta senão
  if v_last_date is null then
    v_new_streak := 1;
  elsif v_last_date = v_today then
    select current_streak into v_new_streak from public.user_score where user_id = new.user_id;
  elsif v_last_date = v_today - 1 then
    select current_streak + 1 into v_new_streak from public.user_score where user_id = new.user_id;
  else
    v_new_streak := 1;
  end if;

  update public.user_score
    set total_points = total_points + v_points,
        xp = xp + v_points,
        level = floor(power((xp + v_points) / 100.0, 1 / 1.5)) + 1,
        current_streak = v_new_streak,
        longest_streak = greatest(longest_streak, v_new_streak),
        last_activity_date = v_today,
        updated_at = now()
    where user_id = new.user_id;

  -- 4. conquistas simples de streak (adicione as suas)
  if v_new_streak = 7 then
    insert into public.achievements (user_id, key) values (new.user_id, 'streak_7')
      on conflict do nothing;
  elsif v_new_streak = 30 then
    insert into public.achievements (user_id, key) values (new.user_id, 'streak_30')
      on conflict do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_activity_insert on public.activities;
create trigger on_activity_insert
  after insert on public.activities
  for each row execute function public.handle_new_activity();
