-- Jay's Health Lab Phase 3 member data schema draft
-- Target: Postgres / Supabase-compatible SQL
-- This is a planning artifact, not yet connected to the static MVP.

create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  display_name text not null default 'Member',
  legacy_local_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists member_goals (
  member_id uuid primary key references members(id) on delete cascade,
  nutrition_program text not null default 'maintain',
  training_goal text,
  coaching_interest text,
  updated_at timestamptz not null default now()
);

create table if not exists foods (
  id text primary key,
  name text not null,
  serving text,
  kcal numeric not null default 0,
  carb_g numeric not null default 0,
  protein_g numeric not null default 0,
  fat_g numeric not null default 0,
  fiber_g numeric not null default 0,
  source text not null default 'seed',
  created_at timestamptz not null default now()
);

create table if not exists custom_foods (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id) on delete cascade,
  name text not null,
  serving text,
  kcal numeric not null default 0,
  carb_g numeric not null default 0,
  protein_g numeric not null default 0,
  fat_g numeric not null default 0,
  fiber_g numeric not null default 0,
  legacy_name text,
  created_at timestamptz not null default now()
);

create table if not exists nutrition_logs (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id) on delete cascade,
  log_date date not null,
  meal text not null,
  food_id text references foods(id),
  custom_food_id uuid references custom_foods(id),
  name_snapshot text not null,
  quantity numeric not null default 1,
  kcal_snapshot numeric,
  carb_g_snapshot numeric,
  protein_g_snapshot numeric,
  fat_g_snapshot numeric,
  fiber_g_snapshot numeric,
  imported_from text,
  created_at timestamptz not null default now(),
  check (quantity > 0),
  check (food_id is not null or custom_food_id is not null or name_snapshot <> '')
);

create table if not exists training_sessions (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references members(id) on delete cascade,
  log_date date not null,
  body_part text not null,
  exercise_name text not null,
  exercise_id text,
  volume_kg numeric not null default 0,
  legacy_local_id text,
  imported_from text,
  created_at timestamptz not null default now()
);

create table if not exists training_sets (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references training_sessions(id) on delete cascade,
  set_index integer not null,
  weight_kg numeric not null default 0,
  reps integer not null,
  volume_kg numeric generated always as (weight_kg * reps) stored,
  check (set_index > 0),
  check (weight_kg >= 0),
  check (reps > 0),
  unique (session_id, set_index)
);

create table if not exists knowledge_categories (
  key text primary key,
  label text not null,
  sort_order integer not null
);

insert into knowledge_categories (key, label, sort_order) values
  ('biomechanics', '운동역학', 1),
  ('nutrition_science', '영양학', 2),
  ('psychophysiology', '생리심리학', 3),
  ('anatomy', '해부학', 4)
on conflict (key) do update set
  label = excluded.label,
  sort_order = excluded.sort_order;

create table if not exists knowledge_content (
  id text primary key,
  category_key text not null references knowledge_categories(key),
  title text not null,
  summary text,
  source_url text,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists saved_content (
  member_id uuid not null references members(id) on delete cascade,
  content_id text not null references knowledge_content(id) on delete cascade,
  saved_at timestamptz not null default now(),
  primary key (member_id, content_id)
);

create table if not exists profile_imports (
  id uuid primary key default gen_random_uuid(),
  member_id uuid references members(id) on delete set null,
  source text not null,
  schema_version integer not null,
  legacy_current_user_id text,
  raw_payload jsonb not null,
  imported_at timestamptz not null default now()
);

create index if not exists nutrition_logs_member_date_idx on nutrition_logs(member_id, log_date desc);
create index if not exists training_sessions_member_date_idx on training_sessions(member_id, log_date desc);
create index if not exists training_sets_session_idx on training_sets(session_id, set_index);
create index if not exists saved_content_member_idx on saved_content(member_id, saved_at desc);
