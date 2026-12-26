# MyExpert architecture foundation

## Stage 1 scope

The public website uses Next.js App Router, React and TypeScript. Its public pages explain the programme, official six-module curriculum, admissions requirements, certificate status and common questions.

Supabase is the production backend for account authentication, PostgreSQL and private file storage. Browser and server client helpers use the public project URL and publishable key, and the Next.js proxy refreshes auth sessions. Applicant account creation, email confirmation and login are connected. The application form, payment flow, course checkpoint attempts and learning records are not active yet.

## Access boundaries

- Applicants can read only their own application and create a draft application for themselves.
- Students can read only their own enrolment record.
- Users can read their own profile and role grants.
- Users cannot assign or elevate their own roles.
- Programme, module and lesson content is publicly readable only after publication.
- Exam answers, answer keys, timing and scoring are reserved for trusted server operations.
- Payment callbacks must be verified server-side before enrolment is created.
- Audit records are server-only.
- Supabase service-role keys and payment secrets must never be exposed to the browser.

## Planned data areas

Identity and roles: profiles, role grants.

Admissions: applications and supporting documents.

Course checkpoint: an optional 60-minute English preparation class followed by a required English readiness test. Students may skip the class and go directly to the test. Keep the question bank and answer keys private; attempts, answers and results are server-controlled. Verified payment unlocks course access; passing the test unlocks the teaching modules. It is not used to decide admission.

Commerce: configurable programme pricing, payment orders, provider transactions, refunds and webhook events.

Learning: programmes, modules, short interactive lessons, learning resources and persistent progress. Break modules into small learning steps with explanations, practice activities, knowledge checks, feedback and resume points.

Assessment: assignments, uploads, rubrics, grades and tutor feedback.

Operations: tutor assignments, announcements, certificates, verification records and audit logs.

## External services to configure

- Supabase Auth and PostgreSQL for account and data services.
- Supabase Storage or an equivalent private object store for documents and assignment files.
- Stripe, Paystack or Flutterwave for payments after the registered business selects its provider and operating currency.
- Cloudflare Stream or an equivalent controlled video delivery service for lessons.
- Vercel for web hosting.

## Before using the migration

Create the intended Supabase project, inspect the SQL migration, and apply it only to that project. Set the public Supabase URL and anon key in local deployment settings. Keep service credentials in server-only secrets. Configure role grants and admin provisioning through trusted server operations.
