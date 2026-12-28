-- Store lesson completion for each enrolled student.
create table public.student_lesson_progress (
  student_id uuid not null references auth.users(id) on delete cascade,
  lesson_key text not null check (lesson_key ~ '^module-[1-6]-[a-z0-9-]+$'),
  completed_at timestamptz not null default now(),
  primary key (student_id, lesson_key)
);

create index student_lesson_progress_recent_idx
  on public.student_lesson_progress (student_id, completed_at desc);

alter table public.student_lesson_progress enable row level security;
revoke all on public.student_lesson_progress from anon, authenticated;
grant all on public.student_lesson_progress to service_role;
