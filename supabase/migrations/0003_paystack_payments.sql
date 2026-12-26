-- Paystack checkout records. Payment status and enrolments are server-controlled.
begin;

update public.programmes
set currency_code = 'NGN',
    fee_minor_units = 2000000,
    updated_at = now()
where slug = 'online-esl-teacher-training';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.applications'::regclass
      and conname = 'applications_id_applicant_id_unique'
  ) then
    alter table public.applications
      add constraint applications_id_applicant_id_unique unique (id, applicant_id);
  end if;
end $$;

create table if not exists public.payment_orders (
  reference text primary key,
  application_id uuid not null references public.applications(id) on delete restrict,
  student_id uuid not null references auth.users(id) on delete restrict,
  programme_id uuid not null references public.programmes(id) on delete restrict,
  amount_minor bigint not null check (amount_minor > 0),
  currency_code text not null check (currency_code ~ '^[A-Z]{3}$'),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'refunded')),
  provider_transaction_id text unique,
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  constraint payment_orders_application_owner_match foreign key (application_id, student_id)
    references public.applications(id, applicant_id) on delete restrict
);

create index if not exists payment_orders_student_created_idx
  on public.payment_orders (student_id, created_at desc);

alter table public.payment_orders enable row level security;

drop policy if exists "Students can read their own payment orders" on public.payment_orders;
create policy "Students can read their own payment orders"
  on public.payment_orders for select to authenticated
  using (student_id = (select auth.uid()));

revoke all on public.payment_orders from anon, authenticated;
grant select on public.payment_orders to authenticated;

commit;
