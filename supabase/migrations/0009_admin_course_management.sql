-- Give the server-only administrator routes the permissions needed to manage
-- modules and lessons. Browser clients continue to see published material only.
grant select, insert, update, delete on public.programmes, public.modules, public.lessons to service_role;

-- Seed the six module records used by the public classroom preview.
insert into public.modules (programme_id, position, title, summary, start_week, end_week, published_at)
select p.id, seed.position, seed.title, seed.summary, seed.start_week, seed.end_week, now()
from public.programmes p
cross join (values
  (1, 'Teaching setup and equipment', 'Prepare your teaching space, equipment, internet and lighting.', 1, 1),
  (2, 'English and teaching foundations', 'Build your language knowledge and core teaching skills.', 1, 3),
  (3, 'Your introduction video', 'Plan and record a confident introduction for employers.', 4, 4),
  (4, 'Build your ESL CV', 'Prepare and tailor two clear CVs for teaching roles.', 4, 4),
  (5, 'Practical platform training', 'Practise teaching with online classroom platforms.', 5, 6),
  (6, 'Get ready for the job', 'Prepare applications, interviews and your career plan.', 7, 8)
) as seed(position, title, summary, start_week, end_week)
where p.slug = 'online-esl-teacher-training'
on conflict (programme_id, position) do update
set title = excluded.title,
    summary = excluded.summary,
    start_week = excluded.start_week,
    end_week = excluded.end_week,
    published_at = coalesce(modules.published_at, excluded.published_at);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'academy-lessons',
  'academy-lessons',
  true,
  262144000,
  array[
    'video/mp4',
    'video/webm',
    'video/quicktime',
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read academy lesson resources" on storage.objects;
create policy "Public can read academy lesson resources"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'academy-lessons');
