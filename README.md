# MYEXPERT

International online ESL Teacher Training Academy

Learn. Teach. Inspire. Go Global.

This is the Stage 1 foundation for the MyExpert public website and platform architecture. The product specification describes a paid, international, English-language, self-paced programme, designed as an eight-week curriculum.

## Run the public website locally

Use Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `app/` holds the homepage and public information routes.
- `components/` holds shared navigation, footer, icons and page framing.
- `public/images/` contains the locally stored page photography.
- `docs/architecture.md` describes the intended backend boundaries and service integrations.
- `supabase/migrations/` contains the initial database foundation.
- `.env.example` lists the public Supabase settings required once a Supabase project exists.

## Included public pages

- Home
- The programme
- Curriculum
- Admissions
- FAQs
- Certification
- Career pathways
- About MyExpert
- Contact
- Application portal entry
- Student login entry

## Platform services

Supabase, payment processing and lesson video services are not configured yet. Application submission, account login, examinations, payment, course access, file uploads and learner progress are not active in this public-site preview.

The database migration is a starter foundation. Review it against the intended Supabase project and security policies before applying it. Do not expose service-role keys, payment credentials or examination answer keys in browser code.

Programme price and currency remain configurable and are not shown on the public site until confirmed.

## Deployment preparation

The project is set up for Next.js deployment on Vercel. A production deployment still needs a verified project owner, configured environment settings, the academy domain and backend services.
