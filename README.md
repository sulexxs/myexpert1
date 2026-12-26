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
- `supabase/migrations/` contains the database foundation and applicant application setup.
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

Supabase browser and server clients are configured through `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Applicant account creation, email confirmation, login and application details are connected. Applicants can save a draft or submit their details. Payment checkout, the English preparation class and readiness check, course access, file uploads and learner progress still need to be built and connected.

Apply the migrations in order to the intended Supabase project. Review each migration and its security policies before applying it. Do not expose service-role keys, payment credentials or examination answer keys in browser code.

Programme price and currency remain configurable and are not shown on the public site until confirmed.

## Deployment preparation

The project is set up for Next.js deployment on Vercel. Production Supabase environment variables have been added to Vercel. Preview and Development scopes, the academy domain and the remaining backend flows still need configuration.
