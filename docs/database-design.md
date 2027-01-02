# Database Design (Proposed)

This is a logical starting model, not an approved final schema. Confirm application fields, roles, workflow, retention, and reporting requirements before creating production migrations.

## 1. Design principles

- Use UUID primary keys for internal records.
- Use foreign keys and database constraints to protect referential integrity.
- Use UTC timestamps and display them in the configured event timezone.
- Separate authentication identity from participant and staff profile data.
- Keep sensitive application data private by default.
- Use explicit status values and controlled transitions.
- Add indexes based on actual query patterns.
- Do not store raw QR tokens.

## 2. Proposed entities

### profiles

- `id` UUID primary key referencing the authentication user.
- `display_name` and minimal account profile fields.
- `created_at`, `updated_at`.

Avoid duplicating sensitive data already held by the identity provider unless there is a clear requirement.

### user_roles

- `id` UUID primary key.
- `user_id` foreign key to profiles.
- `role` controlled enum or constrained text.
- `created_by`, `created_at`.
- Optional scope/assignment fields if role permissions require them.

Role assignment must be restricted to authorized administrators. Never trust a role value supplied by the browser.

### participants

- `id` UUID primary key.
- `user_id` foreign key to profiles.
- Approved participant profile fields only.
- `created_at`, `updated_at`.

Do not assume every applicant is automatically a public delegate.

### applications

- `id` UUID primary key.
- `participant_id` foreign key.
- `status` constrained to approved lifecycle values.
- `submitted_at`, `created_at`, `updated_at`.
- Version or revision metadata where required.

Application form fields may be stored in typed columns or structured JSON depending on the confirmed form. Prefer typed columns for fields used in filtering, authorization, reporting, or constraints.

### application_documents

- `id` UUID primary key.
- `application_id` foreign key.
- Private storage object path.
- Document category, upload timestamp, uploader.
- Review state and reviewer metadata where needed.

Do not store public URLs for private documents.

### application_reviews

- `id` UUID primary key.
- `application_id` foreign key.
- `reviewer_id` foreign key to profiles.
- Review outcome, private notes, timestamps.
- Assignment and review rules must be finalized.

### application_status_history

- `id` UUID primary key.
- `application_id` foreign key.
- Previous and new status.
- Actor, timestamp, reason.
- Append-only through application-level permissions and database protections.

### delegate_public_profiles

- `id` UUID primary key.
- `participant_id` foreign key.
- Publicly approved fields and approved image reference.
- `is_published`, `published_at`, approval actor.

This isolates public content from private application records.

### passes

- `id` UUID primary key.
- `participant_id` foreign key.
- `token_hash` unique.
- `status` (active, revoked, or other approved states).
- `issued_at`, `revoked_at`, issuer.
- Optional expiry only if event policy requires it.

### check_ins

- `id` UUID primary key.
- `pass_id` foreign key with a uniqueness strategy that prevents multiple successful admissions for the same pass/event.
- `checked_in_by` staff user.
- `checked_in_at`.
- Optional checkpoint identifier if multiple entrances are required.

Use a transaction or database function to validate and record a scan atomically.

### notification_outbox

- `id` UUID primary key.
- Event type and minimal template variables/reference.
- Recipient reference.
- Delivery status, attempts, next retry time, provider message ID.
- Safe error metadata and timestamps.

Avoid storing unnecessary copies of full application content in email jobs.

### audit_events

- `id` UUID primary key.
- Actor, action, entity type, entity ID, timestamp.
- Minimal structured metadata with sensitive values excluded.
- Protected against ordinary user modification.

## 3. RLS and access matrix (high level)

| Data                        | Applicant                 | Reviewer         | Application Manager  | Check-in Staff        | Super Admin             |
| --------------------------- | ------------------------- | ---------------- | -------------------- | --------------------- | ----------------------- |
| Own profile                 | Own permitted fields      | No by default    | As required          | No by default         | Admin scope             |
| Own application             | Own record                | Assigned records | Authorized scope     | No                    | Admin scope             |
| Application documents       | Own authorized files      | Assigned files   | Authorized scope     | No                    | Admin scope             |
| Internal review notes       | No                        | Assigned records | Authorized scope     | No                    | Admin scope             |
| Published delegate profiles | Public fields             | As granted       | As granted           | Public/minimum fields | Admin scope             |
| Pass verification           | Own pass status           | No               | As granted           | Verification only     | Admin scope             |
| Check-in records            | Own status only if needed | No               | Reporting if granted | Create/read minimum   | Admin scope             |
| Audit events                | No                        | No               | Limited if granted   | No                    | Authorized audit access |

This matrix is illustrative. Convert it into explicit permission requirements and tested RLS policies before implementation.

## 4. Migration checklist

For every migration:

- Add constraints, foreign keys, indexes, and updated-at behavior as needed.
- Enable RLS on relevant tables.
- Add explicit policies for each permitted operation.
- Confirm no unintended public or anonymous access.
- Test applicant-to-applicant isolation.
- Test reviewer assignment boundaries.
- Test administrative permissions.
- Test storage object authorization separately.
- Test concurrency-sensitive pass and check-in operations.
- Include rollback or forward-recovery notes.

## 5. Data retention

Retention periods are not yet defined. The event owner must approve retention and deletion rules for applications, identity documents, communications, audit records, and check-in data before real data is collected.
