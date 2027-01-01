# Phase 1 local setup

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The public pages work without Supabase configuration. The application validates the public environment values used for page metadata. Supabase values are optional for the current static pages.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

GitHub Actions runs these checks on pull requests and pushes to main.

## Supabase status

The Supabase packages are installed and the example environment lists the project URL and publishable key. Browser and server clients and the Next.js session-refresh proxy are not implemented. No authentication workflows or database schema are active.

## Migration workflow

The repository reserves `supabase/migrations/` for versioned SQL. No migrations have been created or applied. A local Supabase CLI configuration and development project still need to be established before migrations can be run reproducibly. Once approved, record the CLI version and local setup here, add each migration as a versioned file, and verify changes against a disposable local database before review. Production changes require a separate approved process.

## Scope

Portal, administration, scanner and registration pages are informational placeholders. No participant information is collected. Event dates, venue, official description and application requirements await organizer confirmation.
