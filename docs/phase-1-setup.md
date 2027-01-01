# Phase 1 local setup

The application is a modular Next.js App Router foundation. Public information is maintained in `src/features/public-content`. Shared presentation components live in `src/components`. The portal, administration and scanner routes are informational placeholders in this phase.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The application does not collect participant information. The Supabase values are optional for the static foundation.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Use `npm run format` to format the repository and `npm run format:check` to check formatting. CI runs lint, type checking, tests and the production build.

## Configuration

`NEXT_PUBLIC_APP_URL` supplies the application origin. `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are reserved for the Supabase integration. Use local environment files for project-specific values.

No database migrations, participant workflows, email delivery or pass issuance are included in this phase. The event date, venue, official description and application requirements await confirmation.
