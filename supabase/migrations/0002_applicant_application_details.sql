-- Applicant application details and the single MyExpert training programme.
begin;

insert into public.programmes (slug, title, description, duration_weeks, is_published)
values (
  'online-esl-teacher-training',
  'MyExpert Online ESL Teacher Training Academy',
  'An eight-week, self-paced online English teacher training programme.',
  8,
  true
)
on conflict (slug) do update
set title = excluded.title,
    description = excluded.description,
    duration_weeks = excluded.duration_weeks,
    is_published = true,
    updated_at = now();

alter table public.applications
  add column if not exists country text not null default '';

alter table public.applications
  drop constraint if exists applications_submitted_details_complete;

alter table public.applications
  add constraint applications_submitted_details_complete check (
    status <> 'submitted'
    or (
      char_length(trim(country)) between 2 and 120
      and char_length(trim(education_summary)) between 10 and 3000
      and char_length(trim(english_background)) between 10 and 3000
      and char_length(trim(motivation)) between 20 and 3000
    )
  );

create unique index if not exists applications_one_draft_per_applicant_programme
  on public.applications (applicant_id, programme_id)
  where status = 'draft';

drop policy if exists "Applicants can submit their own complete draft applications"
  on public.applications;

create policy "Applicants can submit their own complete draft applications"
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
    and status = 'submitted'
    and submitted_at is not null
    and reviewed_at is null
    and reviewed_by is null
  );

commit;
