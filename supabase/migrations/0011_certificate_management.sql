create table if not exists public.completion_certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_number text not null unique,
  student_id uuid not null references auth.users(id) on delete restrict,
  student_name text not null check (char_length(trim(student_name)) between 1 and 120),
  programme_title text not null default 'Online ESL Teacher Training Programme',
  eligibility_checks jsonb not null check (jsonb_typeof(eligibility_checks) = 'object'),
  issued_at timestamptz not null default now(),
  issued_by uuid not null references auth.users(id) on delete restrict,
  revoked_at timestamptz,
  revoked_by uuid references auth.users(id) on delete set null,
  revoke_reason text check (revoke_reason is null or char_length(trim(revoke_reason)) <= 500)
);

create unique index if not exists completion_certificates_one_active_per_student_idx
  on public.completion_certificates (student_id)
  where revoked_at is null;

create index if not exists completion_certificates_issued_idx
  on public.completion_certificates (issued_at desc);

alter table public.completion_certificates enable row level security;
revoke all on public.completion_certificates from anon, authenticated;
grant all on public.completion_certificates to service_role;
