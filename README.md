# Miss African Essence 2027

A secure, maintainable digital platform for the Miss African Essence 2027 event.

## Project status

**Phase:** Requirements and architecture foundation  
**Application code:** Not yet initialized  
**Repository:** Public GitHub repository

The platform is planned as one modular web application with distinct public, participant, administration, and event check-in experiences.

## Planned capabilities

- Public event website with event information, news, FAQs, and approved delegate profiles.
- Participant registration and application submission.
- Secure participant portal for application status and updates.
- Role-based administration for reviewing and managing applications.
- Email notifications for important application and event updates.
- QR-based participant passes for approved participants, with server-side verification and check-in records.

Voting, ticket sales, payments, livestreaming, and other optional event features are **not in the initial scope**. They require explicit approval and separate requirements.

## Proposed technology

- Next.js App Router and TypeScript
- Supabase: PostgreSQL, Authentication, and private Storage
- Tailwind CSS and shadcn/ui
- Zod and React Hook Form
- Resend for transactional email
- QR generation and server-side verification
- Vitest and Playwright for testing
- Vercel or another approved production host

This is a proposed baseline, not a commitment to a specific hosting plan. Confirm current pricing, usage limits, data residency, privacy, and operational requirements before production deployment.

## Repository guide

- `AGENTS.md` — instructions for AI coding agents and contributors
- `SPEC.md` — product scope and acceptance criteria
- `docs/architecture.md` — application architecture
- `docs/requirements.md` — functional and non-functional requirements
- `docs/database-design.md` — proposed data model
- `docs/security.md` — security and privacy baseline
- `docs/development-roadmap.md` — phased implementation plan
- `supabase/migrations/` — versioned database migrations (to be added)
- `src/` — application source (to be added)
- `tests/` — automated tests (to be added)

## Getting started

The application has not yet been scaffolded. Read `SPEC.md` and `AGENTS.md` before implementation. Do not invent event facts, policies, dates, fees, eligibility criteria, or legal terms; keep unknown values configurable and clearly marked for confirmation.

## Security

Never commit secrets, API keys, real participant records, identity documents, private application files, or production data. Use `.env.example` for variable names and placeholders only. All sensitive data access must be authorized on the server and enforced by database/storage policies.

## Contribution workflow

Use focused branches and pull requests. Run formatting, linting, type checks, tests, and production build checks before merging. Protect `main` when branch protection and CI are configured.
