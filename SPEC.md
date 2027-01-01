# Product Specification

## 1. Product overview

Miss African Essence 2027 is an event platform intended to support event communication and the participant lifecycle through a single web application.

The platform will provide:

1. A public-facing event website.
2. A participant registration and application experience.
3. A secure participant portal.
4. An administration workspace for authorized staff.
5. QR-based pass verification and event check-in.

The event organizers must confirm the official event identity, dates, venue, eligibility, application requirements, privacy policy, and operational workflows before public launch.

## 2. Users and roles

| Role                    | Intended access                                                      |
| ----------------------- | -------------------------------------------------------------------- |
| Visitor                 | Public pages and explicitly published content                        |
| Applicant / Participant | Own profile, own application, status, messages, and pass if approved |
| Reviewer                | Assigned applications and review actions                             |
| Application Manager     | Application queue, assignment, decisions, and applicant records      |
| Communications Manager  | Approved email communications and templates                          |
| Event Manager           | Event configuration, approved delegate content, and event operations |
| Check-in Staff          | QR validation and check-in functions only                            |
| Super Admin             | User roles, system configuration, and full administrative oversight  |

Permissions must be granular. A role must not automatically grant access to unrelated private data. Final role names and permission boundaries require organizer approval.

## 3. Core user journeys

### 3.1 Public visitor

- Visit the home page.
- Read confirmed event information, FAQs, and announcements.
- View delegate profiles only after they have been approved for publication.
- Find the official registration route and contact information.

### 3.2 Applicant

- Create an account and verify email.
- Complete the application form.
- Save a draft if draft support is enabled.
- Submit the application and receive confirmation.
- Sign in to view the application's current status and permitted updates.
- Receive email notifications for defined status changes.
- Access a QR pass only after approval and pass issuance.

### 3.3 Reviewer and application manager

- Sign in with an authorized staff account.
- View only records permitted by their role and assignment.
- Review submitted information and permitted attachments.
- Add internal notes that applicants cannot see.
- Record a recommendation or decision according to the approved workflow.
- Preserve a timestamped history of important actions.

### 3.4 Check-in staff

- Sign in with a restricted staff account.
- Scan a QR code or enter a verification code through an approved fallback.
- Receive a clear valid, invalid, revoked, or already-checked-in result.
- Record check-in atomically and prevent accidental duplicate admissions.
- Avoid displaying unnecessary personal information.

## 4. Application lifecycle

Initial proposed states:

- `draft`
- `submitted`
- `under_review`
- `needs_information`
- `approved`
- `rejected`
- `withdrawn`

The organizers must approve the final states, allowed transitions, who can perform each transition, and whether decisions can be reversed. Every transition must be timestamped and attributable to an authorized actor.

## 5. QR pass lifecycle

- A pass may be issued only to an approved participant.
- Each pass has a cryptographically random, unguessable token.
- The QR code contains only a verification URL or opaque token, never personal information.
- The server validates the token and pass status.
- A pass can be revoked or reissued by an authorized role.
- Check-in is recorded once using a transaction or equivalent concurrency-safe operation.
- Repeated scans return an already-checked-in result and do not create a second admission.
- The check-in interface reveals only the minimum information staff need.

## 6. Initial release boundaries

### In scope

- Responsive public website.
- Registration and application submission.
- Participant authentication and portal.
- Staff authentication and role-based administration.
- Application review and status management.
- Private application file storage, if required by approved form fields.
- Transactional email notifications.
- QR pass issuance, verification, revocation, and check-in.
- Audit events for sensitive administrative actions.
- Basic operational reporting.

### Out of scope unless separately approved

- Public voting or audience voting.
- Paid ticket sales, payment processing, or refunds.
- Public scoring, judging, or leaderboards.
- Livestreaming or video hosting.
- Native mobile applications.
- Complex CRM, accounting, or third-party identity integrations.

## 7. Acceptance criteria for initial release

- Visitors can access public pages without an account.
- Applicants can securely register, submit an application, and view only their own records.
- Staff can access only the functions and records allowed by their assigned permissions.
- Application decisions and status changes are auditable.
- Private files cannot be accessed through public URLs or by unauthorized users.
- Email failures do not corrupt application state and can be retried safely.
- QR tokens cannot be guessed from participant IDs or sequential values.
- Revoked or invalid passes are rejected.
- Concurrent/repeated scans cannot create duplicate check-ins.
- Critical journeys have automated tests.
- The production deployment uses managed secrets, HTTPS, backups, monitoring, and an approved incident-response contact.
- Accessibility and responsive checks are completed before launch.

## 8. Decisions required from event organizers

Do not assume answers to these items:

- Official event name, brand assets, description, dates, timezone, and venue.
- Organizer legal entity and official contact channels.
- Participant eligibility, age requirements, geography, and application window.
- Required application fields and supporting documents.
- Whether minors may apply and, if so, the required guardian-consent process.
- Review stages, decision authority, appeal or correction process.
- Public delegate profile fields and consent process.
- QR pass rules, check-in locations, staff roles, and offline contingency.
- Email sender domain and approved message templates.
- Privacy notice, retention periods, deletion process, and applicable legal requirements.
- Expected applicant volume, traffic peaks, staff count, and availability requirements.
- Hosting, budget, data residency, backup, and support expectations.

## 9. Change control

Any new feature that affects money, participant eligibility, sensitive data, public disclosure, voting integrity, or access permissions requires an explicit requirement update and security review before implementation.
