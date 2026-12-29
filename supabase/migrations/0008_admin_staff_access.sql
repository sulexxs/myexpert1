-- Admin staff-access API verifies the current user's administrator role before
-- using the service role to add or remove tutor grants.
grant select, insert, delete on public.user_role_grants to service_role;
