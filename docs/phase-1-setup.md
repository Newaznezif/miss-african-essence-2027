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

## Local migration workflow

The Supabase CLI is pinned as a development dependency. Install dependencies with
`npm ci` and install and start Docker Desktop or another Docker-compatible
container runtime. The first startup downloads container images.

From the repository root:

```sh
npx supabase --version
npx supabase start
npx supabase status
```

The committed `supabase/config.jsonc` defines the local project. No application
migrations or seed data exist in Phase 1. When a future migration is approved,
create a timestamped file with `npx supabase migration new <name>`, edit the
generated SQL, and review it before applying it locally.

```sh
npx supabase migration up --local
npx supabase migration list --local
```

To verify a fresh replay, run the following only on the disposable local
database. Reset discards local database changes and data.

```sh
npx supabase db reset --local
npx supabase migration list --local
npx supabase stop
```

With no migrations, the migration list should have no application versions.
This workflow does not require linking a hosted project. Do not use remote
targets for local verification.

## Scope

Portal, administration, scanner and registration pages are informational placeholders. No participant information is collected. Event dates, venue, official description and application requirements await organizer confirmation.

## Verification status

The pinned CLI validated supabase/config.jsonc locally. Local startup could not run because Docker/Podman was unavailable. The separate CI job attempts startup, status, local reset and migration listing on Ubuntu. The [main workflow run](https://github.com/NewazNezif/miss-african-essence-2027/actions/runs/53185441369) completed successfully, including startup, status, local reset, migration listing and cleanup. This verifies an empty baseline until application migrations are approved.
