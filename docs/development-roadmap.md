# Development Roadmap

The sequence below is a proposed delivery plan. Do not treat a phase as complete until its acceptance criteria and tests pass.

## Phase 0 — Confirm requirements

**Deliverables**

- Confirmed event identity, dates, venue, organizer contacts, and brand assets.
- Approved applicant eligibility and application fields.
- Approved review stages and decision authority.
- Approved public profile and image-consent rules.
- Approved roles and permission matrix.
- Privacy, retention, deletion, and legal review.
- Traffic, uptime, budget, hosting, and support expectations.

**Exit gate:** The event owner signs off the product scope and unresolved decisions are documented.

## Phase 1 — Repository and application foundation

**Deliverables**

- Next.js App Router application with strict TypeScript.
- Tailwind CSS and accessible component foundation.
- Environment variable validation and safe configuration.
- Formatting, lint, type-check, unit-test, and build scripts.
- CI checks on pull requests.
- Supabase development project and first migration workflow.
- Error handling and structured, privacy-safe logging.

**Exit gate:** A clean clone can install, run, test, and build using documented steps.

## Phase 2 — Identity and authorization

**Deliverables**

- Applicant and staff authentication.
- Email verification and account recovery.
- Role and permission model.
- Server-side authorization helpers.
- Initial RLS policies and tests.
- Admin account provisioning procedure.

**Exit gate:** Applicants cannot access each other's records; staff access is limited by role and scope.

## Phase 3 — Application lifecycle

**Deliverables**

- Configurable registration form.
- Draft and submission workflow.
- Private document upload if required.
- Application review queue and assignment.
- Internal notes and status transitions.
- Applicant-visible status and requests for information.
- Status history and audit events.

**Exit gate:** Full applicant-to-decision journey works and is covered by tests.

## Phase 4 — Communications

**Deliverables**

- Approved email templates.
- Transactional notification outbox and retry handling.
- Delivery status and safe operational visibility.
- Sender domain authentication and test delivery.

**Exit gate:** Provider failures do not corrupt application state; retries are safe.

## Phase 5 — Public event content

**Deliverables**

- Approved event pages and FAQs.
- Announcement management.
- Delegate profile approval and publication workflow.
- Responsive, accessible public experience.
- Metadata and social sharing previews.

**Exit gate:** No private application fields or unapproved media are exposed publicly.

## Phase 6 — QR passes and check-in

**Deliverables**

- Secure token issuance and hash storage.
- Participant pass page and QR rendering.
- Server-side verification endpoint.
- Revocation and reissue controls.
- Restricted scanner interface.
- Atomic duplicate-safe check-in.
- Manual event-day fallback process.

**Exit gate:** Invalid, revoked, and duplicate scans are handled correctly under concurrent tests.

## Phase 7 — Hardening and launch

**Deliverables**

- End-to-end tests for critical journeys.
- Accessibility and mobile testing.
- Security review and dependency audit.
- Load testing based on agreed traffic targets.
- Backup restoration test.
- Monitoring, alerting, and incident response contacts.
- Staff training and event-day runbook.
- Production deployment and rollback plan.

**Exit gate:** Event owner and technical owner approve production readiness.

## Phase 8 — Post-launch improvements

Prioritize enhancements using actual usage, support feedback, and operational evidence. Optional features such as voting, ticketing, payment, or public judging must go through separate scope, integrity, privacy, and security review.

## Current implementation status

Phase 1 is partially complete. The application, public pages, checks, environment parsing and migration directory are present. The pinned local CLI and migration configuration are present. Local replay verification requires a container runtime. Supabase SSR clients and session refresh remain outstanding. No migrations have been applied. Phases 2–7 remain future work.
