# MyExpert architecture foundation

## Stage 1 scope

The public website uses Next.js App Router, React and TypeScript. Its public pages explain the programme, official six-module curriculum, admissions requirements, certificate status and common questions.

Supabase is the production backend for account authentication, PostgreSQL and private file storage. Browser and server client helpers use the public project URL and publishable key, and the Next.js proxy refreshes auth sessions. Applicant account creation, email confirmation, login and application detail drafts/submission are connected. Paystack checkout and server-side payment verification are implemented. All six course modules are available as an open preview with saved lesson progress for signed-in users. The assignment centre supports authenticated submissions, private uploads, student history, assigned tutor review and written feedback.

## Access boundaries

- Applicants can read only their own application, save only their own draft and submit complete details once. Submitted applications are read-only to applicants.
- Students can read only their own enrolment record.
- Students can access only their own assignment submissions and files. Tutor review is limited to students assigned to that tutor; admins can review all submissions.
- Assignment files are stored in a private bucket. Upload URLs are issued only after session checks, and download URLs are short-lived and issued only after checking submission ownership or tutor assignment.
- Users can read their own profile and role grants.
- Users cannot assign or elevate their own roles.
- Programme, module and lesson content is publicly readable while the course preview is open. Payment and checkpoint gates are paused during development.
- Exam answers, answer keys, timing and scoring are reserved for trusted server operations.
- Payment callbacks must be verified server-side before enrolment is created.
- Audit records are server-only.
- Supabase service-role keys and payment secrets must never be exposed to the browser.

## Planned data areas

Identity and roles: profiles, role grants.

Admissions: the application form stores country, education background, English learning/teaching background and motivation. Applicant submissions remain separate from payment and course access. Programme payment is ₦20,000 NGN through Paystack. Checkout is created on the server, and callback/webhook confirmation is verified against the server-side Paystack API before enrolment is written.

Course checkpoint: an optional 60-minute English preparation class followed by an English readiness test. Students may skip the class and go directly to the test. Keep the question bank and answer keys private; attempts, answers and results are server-controlled. During the course preview, all six modules, assignments and the checkpoint are open without payment, and the checkpoint does not gate module access. Reinstate the planned payment and checkpoint gates after the full course is ready. The checkpoint is not used to decide admission.

Commerce: configurable programme pricing, payment orders, provider transactions, refunds and webhook events.

Learning: programmes, modules, short interactive lessons, learning resources and persistent progress. Break modules into small learning steps with explanations, practice activities, knowledge checks, feedback and resume points.

Assessment: assignment submissions, private uploads, attempt history, tutor review, scores and written feedback. Final completion rubrics and certificate automation remain future work.

Operations: tutor assignments, announcements, certificates, verification records and audit logs.

## External services to configure

- Supabase Auth and PostgreSQL for account and data services.
- Supabase Storage or an equivalent private object store for documents and assignment files.
- Paystack for programme payments in NGN; the secret key, webhook signing secret and Supabase service role key are server-only environment variables.
- Cloudflare Stream or an equivalent controlled video delivery service for lessons.
- Vercel for web hosting.

## Database migrations

Apply the migrations in numeric order to the intended Supabase project. Migration `0002_applicant_application_details.sql` seeds the published programme record required by the application form and adds applicant submission constraints and policies. Migration `0003_paystack_payments.sql` sets the fee to ₦20,000 NGN and adds private payment order records. Migration `0006_assignment_centre.sql` creates tutor assignments, private assignment submissions and the private `student-submissions` storage bucket. Set the public Supabase URL and publishable key in deployment settings. Keep `SUPABASE_SERVICE_ROLE_KEY`, `PAYSTACK_SECRET_KEY` and `PAYSTACK_WEBHOOK_SECRET` in server-only secrets. Configure the Paystack webhook URL as `https://myexpert1.vercel.app/api/payments/paystack/webhook`. Configure role grants and tutor-student assignments through trusted server operations.
