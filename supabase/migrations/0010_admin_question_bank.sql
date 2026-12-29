create table if not exists public.readiness_question_bank (
  id text primary key check (id ~ '^R([0-4][0-9]|50)$'),
  section text not null check (char_length(trim(section)) between 1 and 80),
  prompt text not null check (char_length(trim(prompt)) between 1 and 1200),
  choices text[] not null check (array_length(choices, 1) = 4),
  correct_choice smallint not null check (correct_choice between 0 and 3),
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.readiness_question_bank enable row level security;
revoke all on public.readiness_question_bank from anon, authenticated;
grant all on public.readiness_question_bank to service_role;
