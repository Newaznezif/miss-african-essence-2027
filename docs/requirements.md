# Requirements

## 1. Functional requirements

### Public website

- FR-PUB-01: Visitors can view confirmed event information without signing in.
- FR-PUB-02: Staff can publish and unpublish approved announcements and FAQs.
- FR-PUB-03: Delegate profiles are publicly visible only after explicit approval for publication.
- FR-PUB-04: Public pages must not expose private application data or document storage paths.

### Authentication and participant portal

- FR-AUTH-01: Applicants can create an account and verify their email.
- FR-AUTH-02: Users can sign in and securely recover account access.
- FR-PORTAL-01: An applicant can view and update permitted fields on their own profile.
- FR-PORTAL-02: An applicant can create, save, and submit an application according to the approved workflow.
- FR-PORTAL-03: An applicant can view their own application status and applicant-visible messages.
- FR-PORTAL-04: An applicant can access a pass only when one has been issued.

### Application administration

- FR-APP-01: Authorized staff can view applications within their permission scope.
- FR-APP-02: Authorized reviewers can record reviews and internal notes.
- FR-APP-03: Authorized decision-makers can perform only permitted status transitions.
- FR-APP-04: Status changes record actor, timestamp, prior state, new state, and reason where required.
- FR-APP-05: Staff can request additional information without exposing internal notes.
- FR-APP-06: Application attachments are private and authorization-checked.

### Communications

- FR-COM-01: The system sends approved transactional notifications for configured events.
- FR-COM-02: Email delivery attempts and outcomes are recorded without storing unnecessary sensitive content.
- FR-COM-03: Failed notifications can be retried without repeating the underlying business action.
- FR-COM-04: Only authorized roles can send operational communications.

### Passes and check-in

- FR-PASS-01: Only approved participants can receive an active pass.
- FR-PASS-02: Pass tokens are random, unguessable, and validated server-side.
- FR-PASS-03: Authorized staff can revoke and reissue passes.
- FR-CHECK-01: Authorized check-in staff can validate passes.
- FR-CHECK-02: Successful check-in is recorded atomically and cannot be duplicated by concurrent scans.
- FR-CHECK-03: Invalid, revoked, expired (if expiry is configured), and previously used passes return distinct safe outcomes.
- FR-CHECK-04: Check-in records identify the staff account and time of action.

### Administration and audit

- FR-ADMIN-01: Administrators can assign roles through an authorized workflow.
- FR-ADMIN-02: Role assignment and other sensitive actions are audited.
- FR-ADMIN-03: Staff can access only the administrative modules granted by their permissions.
- FR-AUDIT-01: Audit records are protected from ordinary modification and deletion.

## 2. Non-functional requirements

- NFR-SEC-01: Enforce least privilege and deny-by-default authorization.
- NFR-SEC-02: Use HTTPS in all deployed environments.
- NFR-SEC-03: Validate all untrusted input on the server.
- NFR-SEC-04: Enable and test RLS for all tables exposed to client-accessible database APIs.
- NFR-SEC-05: Keep private documents in non-public storage.
- NFR-SEC-06: Keep secrets out of source control, browser bundles, logs, and error messages.
- NFR-PRIV-01: Collect only information required for an approved purpose.
- NFR-PRIV-02: Define retention, deletion, access, and disclosure policies before collecting real applicant data.
- NFR-REL-01: External email failures must not corrupt core application records.
- NFR-REL-02: Check-in operations must be concurrency-safe and idempotent.
- NFR-REL-03: Backups and restoration procedures must be tested before launch.
- NFR-PERF-01: Public pages should use efficient rendering, optimized assets, and caching where safe.
- NFR-ACCESS-01: Forms and navigation should support keyboard use, visible focus, labels, and accessible error messages.
- NFR-RESP-01: Core journeys must work on common mobile and desktop screen sizes.
- NFR-MAINT-01: Schema changes must be versioned and automated checks must run before merge.
- NFR-OBS-01: Operational errors and critical events must be observable without logging secrets or sensitive applicant data.

## 3. Operational requirements to quantify

The organizers and technical owner must set measurable targets for:

- Expected total applications and peak concurrent users.
- Availability during registration and event check-in.
- Maximum acceptable page and API response times.
- Email delivery expectations and retry window.
- Backup frequency and recovery point/time objectives.
- Support coverage and escalation contact during event hours.
- Retention and deletion timelines.

Do not invent service-level targets before these are agreed.
