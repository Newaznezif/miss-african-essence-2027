# Miss African Essence 2027

A modular Next.js application for the Miss African Essence 2027 event.

## Current state

The application includes public information pages, responsive navigation, shared presentation components, public environment validation, unit tests and CI. Portal, administration, scanner and registration pages are informational placeholders. The local Supabase CLI configuration is present. Session integration remains outstanding.

No participant data is collected. Event details and application requirements await organizer confirmation.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

## Documentation

- [Phase 1 setup](docs/phase-1-setup.md)
- [Architecture](docs/architecture.md)
- [Requirements](docs/requirements.md)
- [Database design](docs/database-design.md)
- [Security and privacy baseline](docs/security.md)
- [Development roadmap](docs/development-roadmap.md)
- [Product specification](SPEC.md)
- [Contributor instructions](AGENTS.md)

Voting, ticket sales, payments and livestreaming are outside the approved scope.
