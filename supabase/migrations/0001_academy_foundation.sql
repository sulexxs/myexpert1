-- MyExpert Stage 1 data foundation.
-- Apply only after creating the intended Supabase project and reviewing this migration.
create extension if not exists pgcrypto with schema extensions;

create type public.academy_role as enum (
  'applicant',
  'student',
  'tutor',
  'admin',
  'super_admin'
);

create type public.application_status as enum (
  'draft',
  'submitted',
  'under_review',
  'accepted',
  'declined',
  'withdrawn'
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) between 1 and 120),
  country_code text check (country_code is null or country_code ~ '^[A-Z]{2}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Role grants are changed only by trusted administrative backend operations.
-- Never grant elevated roles from editable profile metadata or a browser client.
create table public.user_role_grants (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.academy_role not null,
  granted_by uuid references auth.users(id) on delete set null,
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table public.programmes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  duration_weeks smallint not null default 8 check (duration_weeks > 0),
  currency_code text check (currency_code is null or currency_code ~ '^[A-Z]{3}$'),
  fee_minor_units bigint check (fee_minor_units is null or fee_minor_units >= 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.modules (
  id uuid primary key default gen_random_uuid(),
  programme_id uuid not null references public.programmes(id) on delete cascade,
  position smallint not null check (position between 1 and 6),
  title text not null,
  summary text not null default '',
  start_week smallint not null check (start_week between 1 and 8),
  end_week smallint not null check (end_week between start_week and 8),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (programme_id, position)
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.modules(id) on delete cascade,
  position smallint not null check (position > 0),
  title text not null,
  learning_objectives text[] not null default '{}',
  notes text not null default '',
  video_asset_id text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  unique (module_id, position)
);

create table public.applications (
  id uuid primary key default gen_random_uuid(),
  applicant_id uuid not null references auth.users(id) on delete restrict,
  programme_id uuid not null references public.programmes(id) on delete restrict,
  reference_code text not null unique default ('MX-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12))),
  status public.application_status not null default 'draft',
  education_summary text not null default '',
  english_background text not null default '',
  motivation text not null default '',
  submitted_at timestamptz,
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index applications_applicant_created_idx
  on public.applications (applicant_id, created_at desc);

create table public.student_enrolments (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users(id) on delete restrict,
  programme_id uuid not null references public.programmes(id) on delete restrict,
  application_id uuid not null unique references public.applications(id) on delete restrict,
  payment_reference text unique,
  payment_verified_at timestamptz,
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (student_id, programme_id)
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.user_role_grants enable row level security;
alter table public.programmes enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.applications enable row level security;
alter table public.student_enrolments enable row level security;
alter table public.audit_logs enable row level security;

create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));
create policy "Users can create their own profile"
  on public.profiles for insert to authenticated
  with check (id = (select auth.uid()));
create policy "Users can update their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "Users can read their own role grants"
  on public.user_role_grants for select to authenticated
  using (user_id = (select auth.uid()));
-- There are intentionally no browser insert, update, or delete policies for role grants.

create policy "Visitors can read published programmes"
  on public.programmes for select
  using (is_published = true);
create policy "Visitors can read modules in published programmes"
  on public.modules for select
  using (
    published_at is not null and exists (
      select 1 from public.programmes p
      where p.id = programme_id and p.is_published = true
    )
  );
create policy "Visitors can read lessons in published modules"
  on public.lessons for select
  using (
    published_at is not null and exists (
      select 1 from public.modules m
      join public.programmes p on p.id = m.programme_id
      where m.id = module_id and m.published_at is not null and p.is_published = true
    )
  );

create policy "Applicants can read their own applications"
  on public.applications for select to authenticated
  using (applicant_id = (select auth.uid()));
create policy "Applicants can create their own draft applications"
  on public.applications for insert to authenticated
  with check (
    applicant_id = (select auth.uid())
    and status = 'draft'
    and submitted_at is null
    and reviewed_at is null
    and reviewed_by is null
  );
create policy "Applicants can update their own unsubmitted draft applications"
  on public.applications for update to authenticated
  using (
    applicant_id = (select auth.uid())
    and status = 'draft'
    and submitted_at is null
    and reviewed_at is null
    and reviewed_by is null
  )
  with check (
    applicant_id = (select auth.uid())
    and status = 'draft'
    and submitted_at is null
    and reviewed_at is null
    and reviewed_by is null
  );
-- Submission and review decisions are changed only by trusted server operations.

create policy "Students can read their own enrolments"
  on public.student_enrolments for select to authenticated
  using (student_id = (select auth.uid()));
-- Enrolment creation is reserved for a verified server-side payment workflow.
-- No client policy can confirm payment or activate a student enrolment.

-- No browser policies are created for audit_logs. It is server-only.
revoke all on public.user_role_grants from anon, authenticated;
grant select on public.user_role_grants to authenticated;
revoke all on public.audit_logs from anon, authenticated;

grant select on public.programmes, public.modules, public.lessons to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.user_role_grants to authenticated;
grant select, insert, update on public.applications to authenticated;
grant select on public.student_enrolments to authenticated;
