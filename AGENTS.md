# Instructions for AI coding agents

These rules apply to all AI coding agents and contributors working in this repository.

## 1. Read before changing

Before implementing a feature, read:

- `SPEC.md`
- `docs/architecture.md`
- `docs/requirements.md`
- `docs/database-design.md`
- `docs/security.md`

If instructions conflict, stop and report the conflict rather than silently choosing a behavior.

## 2. Product truth and scope

- Do not invent event dates, venue details, organizers, sponsors, eligibility rules, application fees, judging criteria, privacy notices, or legal terms.
- Treat unconfirmed values as configuration or explicit TODOs requiring organizer approval.
- Build only capabilities in the approved specification.
- Voting, ticketing, payment processing, public leaderboards, and livestream features are out of scope unless approved through a documented change.
- Do not publish participant data or images without an approved publication workflow and appropriate consent.

## 3. Engineering standards

- Use TypeScript with strict type checking.
- Prefer small, cohesive modules and clear domain boundaries.
- Keep business logic out of presentation components.
- Validate all untrusted input on the server with Zod or an equivalent schema.
- Use server-side authorization for every protected operation. Hiding a button or route in the UI is not authorization.
- Use parameterized database operations; never concatenate untrusted input into SQL.
- Handle loading, empty, error, and success states explicitly.
- Avoid unnecessary dependencies and avoid adding infrastructure without a documented need.
- Keep accessibility, responsive behavior, and maintainability in scope from the start.

## 4. Security and privacy

- Never commit secrets, tokens, credentials, service-role keys, real participant information, identity documents, or production exports.
- Never expose Supabase service-role credentials or other privileged secrets to browser code.
- Apply least privilege and deny-by-default access.
- Every relevant Supabase table must have reviewed Row Level Security (RLS) policies before application access is enabled.
- Storage buckets containing applications or identity documents must be private. Use short-lived authorized access where needed.
- Enforce role and record-level access on the server and in the database.
- Do not log passwords, authentication tokens, QR secrets, identity numbers, or sensitive application content.
- QR codes must contain an opaque, unguessable token or verification URL, not personal details. Store only a cryptographic hash of the token where feasible; verify and revoke it server-side.
- Record security-sensitive administrative actions in an audit trail.
- Never weaken security controls to make a test pass.

## 5. Database and migrations

- Make schema changes through versioned Supabase migrations.
- Do not rely on undocumented manual production database edits.
- Include appropriate constraints, indexes, foreign keys, and timestamps.
- Use explicit status values and documented transitions.
- Make check-in operations safe against duplicate scans and concurrent requests.
- Keep seed data fictional and clearly labeled.

## 6. Testing and quality

For each change:

1. Add or update unit tests for business rules.
2. Add integration tests for database behavior and authorization where practical.
3. Add end-to-end tests for critical user journeys.
4. Run lint, type checking, tests, and production build.
5. Report commands run, results, known gaps, and any manual configuration required.

Never claim a check passed unless it was actually run and passed.

## 7. Change discipline

- Inspect existing files before editing; preserve working behavior.
- Keep changes focused and explain material architectural decisions.
- Update documentation when behavior, data structures, environment variables, or security assumptions change.
- Do not delete user data, files, migrations, or features without explicit approval.
- Do not deploy to production, alter production data, send real emails, or change external service settings without explicit authorization.
- If requirements are ambiguous in a way that affects privacy, money, eligibility, or access control, ask before implementing.

## 8. Completion report

At the end of a task, summarize:

- What changed
- Files added or modified
- Tests and checks run, with outcomes
- Security or migration implications
- Remaining decisions or blockers
