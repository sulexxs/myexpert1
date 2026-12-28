-- Private course assignment submissions, uploads, and tutor feedback.
create table public.tutor_student_assignments (
  student_id uuid not null references auth.users(id) on delete cascade,
  tutor_id uuid not null references auth.users(id) on delete cascade,
  assigned_by uuid references auth.users(id) on delete set null,
  assigned_at timestamptz not null default now(),
  primary key (student_id, tutor_id),
  check (student_id <> tutor_id)
);

create index tutor_student_assignments_tutor_idx
  on public.tutor_student_assignments (tutor_id, assigned_at desc);

create table public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users(id) on delete cascade,
  assignment_key text not null check (assignment_key in (
    'module-1-setup-evidence',
    'module-2-grammar-phonology-check',
    'module-2-lesson-plan',
    'module-3-introduction-video',
    'module-4-tailored-cvs',
    'module-5-teaching-demonstrations',
    'module-6-job-applications',
    'module-6-mock-interview'
  )),
  response_text text not null default '' check (char_length(response_text) <= 12000),
  external_url text check (external_url is null or external_url ~ '^https://'),
  files jsonb not null default '[]'::jsonb check (jsonb_typeof(files) = 'array'),
  status text not null default 'submitted' check (status in ('submitted', 'reviewed', 'revision_requested')),
  score numeric(5,2) check (score is null or score between 0 and 100),
  tutor_feedback text check (tutor_feedback is null or char_length(tutor_feedback) <= 12000),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null
);

create index assignment_submissions_student_idx
  on public.assignment_submissions (student_id, assignment_key, submitted_at desc);
create index assignment_submissions_review_queue_idx
  on public.assignment_submissions (status, submitted_at desc);

alter table public.tutor_student_assignments enable row level security;
alter table public.assignment_submissions enable row level security;
revoke all on public.tutor_student_assignments, public.assignment_submissions from anon, authenticated;
grant all on public.tutor_student_assignments, public.assignment_submissions to service_role;
-- Reads and writes go through server routes that verify the signed-in student,
-- tutor assignment, and tutor/admin role before using the service role.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'student-submissions',
  'student-submissions',
  false,
  50000000,
  array[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'video/mp4',
    'video/webm',
    'video/quicktime',
    'audio/mpeg',
    'audio/mp4',
    'audio/webm'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
