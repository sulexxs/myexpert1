-- The admin tutor assignment API uses the Supabase service role after it
-- verifies the signed-in user's administrator role. RLS bypass does not
-- replace PostgreSQL table privileges, so grant only the operations needed
-- for this workflow.
grant select on public.profiles, public.user_role_grants to service_role;
grant select, insert, update, delete on public.tutor_student_assignments to service_role;
