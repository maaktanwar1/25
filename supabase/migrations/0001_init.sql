-- Money Saarthi — Initial schema
-- Profiles, token usage, watchlist, RLS policies

-- ============================================
-- TABLES
-- ============================================

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  plan text not null default 'free' check (plan in ('free','pro','premium')),
  plan_expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.token_usage (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  feature text not null,
  tokens_used int not null,
  cost_usd numeric(10,6),
  created_at timestamptz not null default now()
);
create index on public.token_usage (user_id, created_at desc);

create table public.watchlist (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  symbol text not null,
  added_at timestamptz not null default now(),
  unique(user_id, symbol)
);

-- ============================================
-- VIEWS
-- ============================================

create view public.v_token_usage_today as
select
  user_id,
  coalesce(sum(tokens_used), 0)::int as tokens_used_today
from public.token_usage
where created_at >= (now() at time zone 'Asia/Kolkata')::date
group by user_id;

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

alter table public.profiles enable row level security;
alter table public.token_usage enable row level security;
alter table public.watchlist enable row level security;

create policy "profile_self_read"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profile_self_update"
  on public.profiles for update
  using (auth.uid() = id);

create policy "token_usage_self_read"
  on public.token_usage for select
  using (auth.uid() = user_id);

create policy "watchlist_self_all"
  on public.watchlist for all
  using (auth.uid() = user_id);

-- ============================================
-- TRIGGER: auto-create profile on signup
-- ============================================

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
