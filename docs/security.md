# Security and Privacy Baseline

## 1. Security objectives

Protect applicant and participant information, prevent unauthorized administrative actions, preserve application decision integrity, and ensure that event passes cannot be trivially forged or reused.

## 2. Threat areas

The implementation must consider:

- Account takeover, weak authentication, and session theft.
- Broken access control and insecure direct object references.
- Unauthorized access to application documents.
- Privilege escalation and malicious role assignment.
- Injection, cross-site scripting, CSRF, and unsafe redirects.
- Abuse of registration, login, password reset, email, and QR endpoints.
- QR token guessing, leakage, replay, and duplicate check-in.
- Email spoofing and notification abuse.
- Accidental publication of private participant information.
- Secret leakage through Git, logs, browser bundles, or deployment settings.
- Dependency vulnerabilities and compromised build/deployment credentials.
- Data loss, service outage, and insufficient event-day contingency.

## 3. Identity and access

- Use a supported authentication provider and secure session handling.
- Require verified accounts for applicant and staff workflows.
- Require multi-factor authentication for privileged staff where supported and operationally feasible.
- Assign roles only through trusted server-side administrative workflows.
- Apply least privilege and deny-by-default rules.
- Check authorization at every server-side operation.
- Enforce record ownership and reviewer assignment, not just broad role membership.
- Revoke access promptly when staff responsibilities end.

## 4. Database and storage

- Enable RLS for every table reachable through client-accessible Supabase APIs.
- Write explicit SELECT, INSERT, UPDATE, and DELETE policies as applicable.
- Test policies with separate identities and negative test cases.
- Keep service-role credentials server-only and out of browser bundles.
- Store application documents in private buckets.
- Authorize every file access and use short-lived signed URLs when needed.
- Restrict upload type, size, and count; inspect files safely before staff use.
- Avoid exposing storage object paths or private records through public APIs.

## 5. QR security

- Use a cryptographically secure random generator with sufficient entropy.
- Store only a one-way hash of the raw token.
- Never derive a token from a participant ID, email, timestamp, or sequential number.
- Put no personal data in the QR code.
- Validate token, pass state, event association, and participant approval on the server.
- Support revocation and controlled reissue.
- Record successful check-in atomically and enforce uniqueness.
- Rate-limit failed verification attempts and avoid leaking token details in logs.
- Define a manual fallback process for network or device failure.

## 6. Application security

- Validate all inputs on the server.
- Use parameterized database access.
- Escape untrusted output and use framework protections against XSS/CSRF.
- Apply rate limits to sensitive endpoints.
- Use secure headers and a restrictive Content Security Policy where compatible.
- Keep dependencies updated and review security advisories.
- Avoid leaking stack traces, secrets, or private records to users.
- Separate development, staging, and production credentials.

## 7. Privacy

Before collecting real applicant data, obtain approval for:

- A clear privacy notice and collection purpose.
- Minimum necessary form fields.
- Public profile and image consent.
- Retention and deletion schedules.
- Staff access and confidentiality obligations.
- Handling of minors and guardian consent, if minors are eligible.
- Data-subject requests and incident notification responsibilities.
- Applicable laws and any cross-border processing or data residency requirements.

Do not assume a particular jurisdictional compliance regime without legal review.

## 8. Audit and monitoring

Audit sensitive events, including:

- Role assignment and removal.
- Application status changes and decisions.
- Access to or changes in sensitive application records where appropriate.
- Pass issuance, revocation, and reissue.
- Check-in outcomes and manual overrides.
- Bulk communications and configuration changes.

Logs must not contain passwords, raw tokens, full identity documents, or unnecessary personal data. Restrict audit access and define retention.

## 9. Production readiness gate

Do not launch until:

- RLS and storage policies have been reviewed and tested.
- Privileged accounts are secured.
- Secrets are stored in managed environment settings.
- HTTPS and secure cookie/session settings are enabled.
- Backup and restore have been tested.
- Error monitoring and escalation ownership are configured.
- Rate limits and abuse controls are enabled.
- Privacy notice, consent, retention, and deletion procedures are approved.
- QR replay and duplicate check-in tests pass.
- A documented event-day outage and manual check-in procedure exists.
