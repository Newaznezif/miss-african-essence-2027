# Architecture

## 1. Architecture decision

Start with a **modular monolith**: one Next.js application, one Supabase project, and clearly separated domain modules. This keeps deployment and maintenance manageable while allowing the product to grow without premature microservices.

This is a proposed architecture. Validate it against team skills, hosting terms, budget, expected traffic, privacy obligations, and operational support before production use.

## 2. Proposed stack

| Layer                  | Proposed technology            | Responsibility                                                         |
| ---------------------- | ------------------------------ | ---------------------------------------------------------------------- |
| Web application        | Next.js App Router, TypeScript | Public pages, portals, server-rendered routes, server actions/handlers |
| UI                     | Tailwind CSS, shadcn/ui        | Responsive and accessible components                                   |
| Validation             | Zod                            | Runtime validation of untrusted inputs                                 |
| Forms                  | React Hook Form                | Client-side form state and UX                                          |
| Database               | Supabase PostgreSQL            | Relational data, constraints, transactions                             |
| Authentication         | Supabase Auth                  | User identity and sessions                                             |
| File storage           | Supabase Storage               | Private application documents                                          |
| Email                  | Resend                         | Transactional notifications                                            |
| QR                     | QR generation library          | Render pass QR from an opaque verification URL                         |
| Unit/integration tests | Vitest                         | Domain logic and service tests                                         |
| End-to-end tests       | Playwright                     | Critical browser workflows                                             |
| Hosting                | Vercel or approved alternative | Web deployment and runtime                                             |

Do not assume free hosting tiers are suitable for a public production event. Confirm current commercial terms, limits, support, privacy, and service-level needs.

## 3. Application areas

Suggested route structure:

```text
src/
  app/
    (public)/
      page.tsx
      about/
      event/
      delegates/
      news/
      faq/
      register/
    (auth)/
      sign-in/
      verify/
      password-reset/
    portal/
      page.tsx
      application/
      pass/
      notifications/
    admin/
      page.tsx
      applications/
      users/
      delegates/
      communications/
      settings/
    scanner/
      page.tsx
    api/
      webhooks/
  components/
  features/
    applications/
    participants/
    reviews/
    passes/
    check-in/
    communications/
    administration/
  lib/
    auth/
    db/
    email/
    validation/
    security/
  types/
supabase/
  migrations/
  seed.sql
tests/
  unit/
  integration/
  e2e/
```

Adapt route names as requirements mature. Do not create empty abstractions without a concrete use.

## 4. Domain boundaries

- **Identity and access:** accounts, sessions, roles, permission checks.
- **Participants:** participant profile and contact information.
- **Applications:** form submissions, attachments, status transitions.
- **Reviews:** assignments, recommendations, internal notes, decisions.
- **Published content:** approved delegate profiles, announcements, FAQs.
- **Passes:** issuance, token hashing, revocation, verification.
- **Check-in:** scan attempts, successful admissions, event staff attribution.
- **Communications:** templates, delivery attempts, notification preferences.
- **Audit:** immutable record of sensitive administrative actions.

Keep domain rules in server-side services, not UI components.

## 5. Request and authorization flow

1. Browser sends a request to a Next.js route, server action, or API handler.
2. Server validates the session and input.
3. Server checks role, permission, record ownership, and assignment.
4. Server performs the operation using a least-privilege database context.
5. PostgreSQL constraints and RLS provide defense in depth.
6. Sensitive actions create an audit event.
7. The application returns only the minimum data needed by the caller.

Never rely solely on middleware, client-side route guards, hidden controls, or UI state for authorization.

## 6. Supabase integration

- Use the Supabase SSR integration correctly for server-side session handling.
- Use the publishable/anonymous key only in contexts designed for it and protected by RLS.
- Keep the service-role key server-only; prefer avoiding it for ordinary user operations.
- Use migrations as the source of truth for schema and policies.
- Keep application documents in private buckets.
- Use signed URLs with short expiry only after authorization.
- Test RLS policies using separate applicant and staff identities.

## 7. Email processing

Email is an external side effect. Do not let a temporary email-provider failure roll back a successfully submitted application.

Recommended flow:

- Commit the application/status change and a notification job/outbox record.
- A retryable server process sends the email.
- Record provider message ID, attempt count, result, and safe error metadata.
- Make retries idempotent to avoid duplicate messages.

A dedicated queue is not required for the first version unless throughput or reliability requirements justify it. Select the processing mechanism during implementation and document its operational limits.

## 8. QR and check-in design

- Generate high-entropy random tokens using a cryptographically secure random generator.
- Store a one-way hash of the token, associated participant/pass, status, and timestamps.
- Encode a HTTPS verification URL with the raw token in the QR.
- Do not include names, email addresses, application IDs, or other personal data in the QR payload.
- Verify server-side, enforce revocation and event rules, and record check-in atomically.
- Rate-limit verification endpoints and avoid exposing token material in logs or analytics.
- Provide a controlled manual lookup fallback for scanner failures.

## 9. Deployment topology

Initial production topology:

- One Next.js deployment.
- One Supabase project with production database, Auth, and Storage.
- One transactional email provider account.
- Separate development/staging and production environments where budget and operations permit.
- Managed environment secrets, HTTPS, database backups, error monitoring, and a documented recovery owner.

Do not deploy production until ownership, support, backup restoration, privacy, and incident-response responsibilities are assigned.
