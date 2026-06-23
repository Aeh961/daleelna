# Daleelna

Daleelna (دليلنا) means "Our Guide." It is a production-ready starting point for an Arab community resource hub serving Washington, Oregon, and Idaho, with architecture prepared for future iOS and Android clients.

## Features Built

- Next.js 15 App Router, React, TypeScript, Tailwind CSS
- Prisma schema for users, roles, resources, businesses, events, jobs, submissions, reviews, analytics, search logs, notifications, categories, and tags
- NextAuth credentials wiring with role-ready user records
- Public homepage with filtered search, featured resources, categories, events, jobs, and businesses
- Resource, business, event, and job directory pages
- Resource detail pages
- Submission and edit-submission flows with Zod validation and approval workflow messaging
- Admin dashboard and moderation review queue
- English/Arabic language-toggle preparation
- Mobile-ready JSON APIs for resources, events, jobs, and hybrid search
- AI-like search without paid APIs: Fuse.js fuzzy search, tag matching, keyword scoring, and a service boundary ready for PostgreSQL full-text search and local embeddings
- Seed data for Seattle, Bellevue, Redmond, Kirkland, Tacoma, Everett, Portland, Beaverton, Hillsboro, and Boise coverage

## Screenshots

### Homepage

![Daleelna homepage](public/screenshots/homepage.jpg)

### Search

![Daleelna filtered search](public/screenshots/search.jpg)

### Submit Page

![Daleelna submit page](public/screenshots/submit.jpg)

### Admin Dashboard

![Daleelna admin dashboard](public/screenshots/admin.jpg)

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma ORM
- NextAuth
- Zustand-ready dependency
- TanStack Query-ready dependency
- Zod validation
- Server Actions
- Vercel-ready project structure

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create environment variables:

```bash
cp .env.example .env
```

3. Update `DATABASE_URL` for your PostgreSQL database.

4. Set a local seed admin password:

```bash
SEED_ADMIN_PASSWORD="replace-with-a-local-dev-password"
```

5. Generate Prisma client and run migrations:

```bash
npm run db:generate
npm run db:migrate
```

6. Seed sample community data and the admin account:

```bash
npm run db:seed
```

The seeded admin user is:

- Email: `admin@daleelna.org`
- Password: the value of `SEED_ADMIN_PASSWORD`

7. Start the app:

```bash
npm run dev
```

## API Surfaces

- `GET /api/resources`
- `GET /api/events`
- `GET /api/jobs`
- `GET /api/search?q=arab%20grocery%20near%20bellevue`

These endpoints are intentionally separate from page components so future React Native apps can consume the same backend.

## Search Architecture

Version 2 uses a hybrid search service:

- PostgreSQL full-text search planned at the database layer
- Fuse.js fuzzy search for forgiving user input
- Tag and category matching
- City/state matching
- Similarity-style score fusion
- UI filters for type, category, city, and state

Future local embeddings can be added behind `lib/search.ts` without changing pages or mobile API contracts.

## Deployment

The app is ready for Vercel with Supabase PostgreSQL:

1. Create a Supabase project.
2. Copy the Supabase pooled PostgreSQL connection string into `DATABASE_URL`.
3. Add `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, and `SEED_ADMIN_PASSWORD` in Vercel project environment variables.
4. Set `NEXTAUTH_URL` to the production Vercel URL after deployment.
5. Run `npx prisma migrate deploy` from CI or a trusted deployment step.
6. Run `npm run db:seed` only when intentionally seeding a fresh environment.
7. For Supabase, prefer the pooled connection URL for serverless runtime and the direct URL for migrations if your deployment pipeline supports separate env vars.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for the mobile app roadmap and planned future versions.
