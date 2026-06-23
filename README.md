# Daleelna

Daleelna (دليلنا) means "Our Guide." It is a production-ready starting point for an Arab community resource hub serving Washington, Oregon, and Idaho, with architecture prepared for future iOS and Android clients.

## Features Built

- Next.js 15 App Router, React, TypeScript, Tailwind CSS
- Prisma schema for users, roles, resources, businesses, events, jobs, submissions, reviews, analytics, search logs, notifications, categories, and tags
- NextAuth credentials wiring with role-ready user records
- Public homepage with search, featured resources, categories, events, jobs, and businesses
- Resource, business, event, and job directory pages
- Submission form with Zod validation and approval workflow messaging
- Admin dashboard shell with pending submissions, management queues, and analytics overview
- Mobile-ready JSON APIs for resources, events, jobs, and hybrid search
- AI-like search without paid APIs: Fuse.js fuzzy search, tag matching, keyword scoring, and a service boundary ready for PostgreSQL full-text search and local embeddings
- Seed data for Seattle, Bellevue, Redmond, Kirkland, Tacoma, Everett, Portland, Beaverton, Hillsboro, and Boise coverage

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

4. Generate Prisma client and run migrations:

```bash
npm run db:generate
npm run db:migrate
```

5. Seed sample community data:

```bash
npm run db:seed
```

6. Start the app:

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

Version 1 uses a hybrid search service:

- PostgreSQL full-text search planned at the database layer
- Fuse.js fuzzy search for forgiving user input
- Tag and category matching
- City/state matching
- Similarity-style score fusion

Future local embeddings can be added behind `lib/search.ts` without changing pages or mobile API contracts.

## Deployment

The app is ready for Vercel:

1. Create a PostgreSQL database.
2. Add `DATABASE_URL`, `NEXTAUTH_SECRET`, and `NEXTAUTH_URL` to Vercel environment variables.
3. Run `prisma migrate deploy` during deployment or from CI.
4. Seed production data intentionally using `npm run db:seed` only when appropriate.

## Roadmap

- Persist submission form data to Prisma with authenticated submitters
- Moderator review screens with approve, reject, and needs-revision actions
- Role-based route protection
- PostgreSQL full-text indexes and trigram similarity
- Local embedding adapter for semantic search
- Ratings and review UX for businesses
- Saved resources and personalized notifications
- React Native mobile apps sharing the same APIs
- Multi-region expansion across the United States and Canada
