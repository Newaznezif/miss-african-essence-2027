# Frontend demonstration

## Implementation plan

1. Extend the existing public identity with information pages and participation navigation.
2. Add shared workspace layouts, actions, status badges, dialogs and responsive styles.
3. Demonstrate the participant wizard, draft, review and status journey using in-memory data.
4. Demonstrate staff search, filtering, review decisions, reporting and simulated check-in.
5. Validate the application with unit tests, formatting, lint, type checking and a production build.

## Demo boundaries

All sample records are fictional. State lives in React memory and resets on a full page reload. No account is created, no credentials are collected, no documents are uploaded, and no application or check-in is sent to a database. The scanner presents selectable illustrative results without using a camera or validating a pass.

## Navigation

- Public information: /, /about, /event, /delegates, /news, /faq, /eligibility, /how-to-apply, /contact, /privacy, /terms
- Account previews: /register, /login, /forgot-password, /reset-password
- Participant workspace: /portal, /portal/application/new, /portal/application/details, /portal/profile, /portal/notifications, /portal/settings
- Staff workspace: /admin/login, /admin, /admin/applications, /admin/applicants, /admin/reports, /admin/notifications, /admin/settings
- Check-in preview: /scanner, /scanner/history

Official event details, eligibility, documents, competition questions, privacy notices and terms require organizer approval. Backend integrations and production workflows remain future work.
