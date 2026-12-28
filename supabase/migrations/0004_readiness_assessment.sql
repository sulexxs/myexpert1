-- Secure course readiness checkpoint attempts and responses.
create table public.readiness_attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'started' check (status in ('started', 'submitted')),
  score smallint check (score is null or score between 0 and 50),
  pass_mark smallint not null default 30 check (pass_mark = 30),
  total_questions smallint not null default 50 check (total_questions = 50),
  passed boolean,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  check ((status = 'started' and score is null and passed is null and submitted_at is null)
      or (status = 'submitted' and score is not null and passed is not null and submitted_at is not null))
);

create index readiness_attempts_student_idx
  on public.readiness_attempts (student_id, started_at desc);

create table public.readiness_responses (
  attempt_id uuid not null references public.readiness_attempts(id) on delete cascade,
  question_id text not null check (question_id ~ '^R([0-4][0-9]|50)$'),
  selected_choice smallint not null check (selected_choice between 0 and 3),
  is_correct boolean not null,
  primary key (attempt_id, question_id)
);

alter table public.readiness_attempts enable row level security;
alter table public.readiness_responses enable row level security;
revoke all on public.readiness_attempts, public.readiness_responses from anon, authenticated;
grant all on public.readiness_attempts, public.readiness_responses to service_role;

create or replace function public.submit_readiness_attempt(
  p_attempt_id uuid,
  p_student_id uuid,
  p_score integer,
  p_responses jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_attempt public.readiness_attempts%rowtype;
  v_count integer;
begin
  if p_score < 0 or p_score > 50 or jsonb_typeof(p_responses) <> 'array' then
    raise exception 'Invalid readiness submission';
  end if;

  select * into v_attempt
  from public.readiness_attempts
  where id = p_attempt_id and student_id = p_student_id
  for update;

  if not found or v_attempt.status <> 'started' then
    raise exception 'Readiness attempt is missing or already submitted';
  end if;

  select count(*) into v_count from jsonb_to_recordset(p_responses)
    as response("questionId" text, choice integer, "isCorrect" boolean);
  if v_count <> 50 then
    raise exception 'All 50 responses are required';
  end if;

  insert into public.readiness_responses (attempt_id, question_id, selected_choice, is_correct)
  select p_attempt_id, response."questionId", response.choice, response."isCorrect"
  from jsonb_to_recordset(p_responses)
    as response("questionId" text, choice integer, "isCorrect" boolean);

  update public.readiness_attempts
  set status = 'submitted', score = p_score, passed = (p_score >= pass_mark), submitted_at = now()
  where id = p_attempt_id;

  return jsonb_build_object('score', p_score, 'passMark', v_attempt.pass_mark, 'passed', p_score >= v_attempt.pass_mark);
end;
$$;

revoke all on function public.submit_readiness_attempt(uuid, uuid, integer, jsonb) from public, anon, authenticated;
grant execute on function public.submit_readiness_attempt(uuid, uuid, integer, jsonb) to service_role;
