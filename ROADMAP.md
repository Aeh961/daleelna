# Daleelna Roadmap

## Version 3: Moderation and Auth Completion

- Persist create/edit submission flows through Prisma.
- Add protected moderator and admin routes.
- Add moderator actions for approve, reject, and request changes.
- Add notification records when submissions change status.
- Add audit history for moderation decisions.

## Version 4: Search and Data Quality

- Add PostgreSQL full-text search indexes.
- Add trigram similarity for misspellings and transliterated Arabic names.
- Store search logs and popular query analytics.
- Add duplicate detection before new submissions enter moderation.
- Add CSV import workflow for trusted community data partners.

## Version 5: Mobile API Foundation

- Stabilize API contracts for resources, businesses, events, jobs, auth, and saved items.
- Add cursor pagination and consistent error envelopes.
- Add mobile session strategy and refresh-token plan.
- Add push-notification preference models.
- Add OpenAPI documentation for React Native clients.

## Version 6: React Native Apps

- Build shared TypeScript API client.
- Launch iOS and Android browsing, search, and saved listings.
- Add mobile submission drafts.
- Add location-aware search filters with privacy controls.
- Add Arabic/English locale packs shared with web.

## Future Expansion

- Expand from Washington, Oregon, and Idaho to the United States and Canada.
- Add community organization verification workflows.
- Add ratings and reviews for businesses.
- Add volunteer matching and event attendance tools.
- Add local embedding search once a reliable self-hosted model is selected.
