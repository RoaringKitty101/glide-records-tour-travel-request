# Glide Records Tour Travel Request

A scoped ServiceNow application for submitting travel requests for Glide Records Music artists and crew. The application is authored with the ServiceNow SDK and Fluent APIs.

## What is included

- A **Travel Request** table and four-section form for trip basics, transportation, international travel, and business justification.
- Conditional visibility for flight class, rental car size, mileage, and passport/visa fields.
- Server-side lifecycle, date/cost/transport validation, transition history, and requester/approver notifications.
- Record ACLs for read, create, update-own, and admin delete access.
- A dedicated catalog item and Flow Designer orchestration that creates an RITM and manager-assigned SCTASK; native task approval updates the Travel Request.
- Supporting traveler, cost, booking, and integration metadata tables, plus V2 and V3 ATF suites.
- A **Tour Travel** application menu with a **Travel Requests** list module.
- A role-restricted **Tour Travel Operations** workspace for approvals, requests, and travel administration.
- Three demo requests for Querystring, The Rollbacks, and Major Outage.

## Non-production PDI

- **Tour Travel Request application:** [Open the app record](https://dev497300.service-now.com/sys_app.do?sys_id=369869e01ead438d9e64dcdad313126a)
- **Travel Requests:** [Open the request list](https://dev497300.service-now.com/x_2329604_tour_tra_travel_request_list.do)
- **Tour Travel Operations workspace:** [Open the workspace](https://dev497300.service-now.com/now/tour-travel-operations/home) (requires an approver or administrator role)

## Project layout

- `src/fluent/travel-request.now.ts` — Fluent application entry point that exports the focused modules under `src/fluent/`.
- `src/fluent/workspace.now.ts` — operations workspace, role-filtered lists, and route access control (`/now/tour-travel-operations` after installation).
- `src/fluent/generated/keys.ts` — generated ServiceNow identifiers; do not edit by hand.
- `now.config.json` — application scope and name.
- `docs/V1.0/`, `docs/V2.0/`, and `docs/V3.0/` — versioned requirements, designs, and QA coverage.
- `docs/automation.md` — shared automation instructions.

## Build and install

Requires Node.js/npm and a ServiceNow SDK-compatible environment. Install dependencies if they are not present:

```powershell
npm install
npm run build
```

To install into a ServiceNow instance, configure the SDK connection for the intended instance and run:

```powershell
npm run deploy
```

Verify the configured instance and application scope before installing. The repository does not contain instance credentials. A local build check is available at [docs/scripts/validate.ps1](docs/scripts/validate.ps1).

The Tour Travel Operations workspace was installed to the non-production PDI on 2026-12-02. The route and role restrictions are defined in `src/fluent/workspace.now.ts`.

## ServiceNow implementation guides

- [V1.0 requirements](docs/V1.0/requirements.md)
- [Proposed V2 requirements](docs/V2.0/requirementsV2.md)
- [V3 catalog approval design](docs/V3.0/detailed-design.md)
- [V3 catalog approval QA cases](docs/V3.0/qa-test-cases.md)
- [V1.0 detailed design](docs/V1.0/detailed-design.md)
- [V1.0 low-level design and build procedures](docs/V1.0/low-level-design.md)
- [V1.0 QA test cases](docs/V1.0/qa-test-cases.md)
- [Automation guide](docs/automation.md)

The same functional design can be implemented from the SDK source in ServiceNow Studio or manually with the platform's table, form, UI policy, ACL, catalog, and Flow Designer tools. The low-level design describes both paths.
