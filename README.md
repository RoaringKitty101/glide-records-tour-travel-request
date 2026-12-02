# Glide Records Tour Travel Request

A scoped ServiceNow application for submitting travel requests for Glide Records Music artists and crew. The application is authored with the ServiceNow SDK and Fluent APIs.

## What is included

- A **Travel Request** table and four-section form for trip basics, transportation, international travel, and business justification.
- Conditional visibility for flight class, rental car size, mileage, and passport/visa fields.
- Record ACLs for read, create, update-own, and admin delete access.
- A **Tour Travel** application menu with a **Travel Requests** list module.
- Three demo requests for Querystring, The Rollbacks, and Major Outage.

The current implementation does not include an approval workflow, notifications, expense reconciliation, or server-side validation of date order and transportation-specific fields. See the [requirements](docs/V1.0/requirements.md) and [QA cases](docs/V1.0/qa-test-cases.md) for scope and known gaps.

## Project layout

- `src/fluent/travel-request.now.ts` — application table, form, UI policies, ACLs, menu/module, and demo records.
- `src/fluent/generated/keys.ts` — generated ServiceNow identifiers; do not edit by hand.
- `now.config.json` — application scope and name.
- `docs/V1.0/` and `docs/V2.0/` — versioned requirements, designs, and QA coverage.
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

## ServiceNow implementation guides

- [V1.0 requirements](docs/V1.0/requirements.md)
- [Proposed V2 requirements](docs/V2.0/requirementsV2.md)
- [V1.0 detailed design](docs/V1.0/detailed-design.md)
- [V1.0 low-level design and build procedures](docs/V1.0/low-level-design.md)
- [V1.0 QA test cases](docs/V1.0/qa-test-cases.md)
- [Automation guide](docs/automation.md)

The same functional design can be implemented from the SDK source in ServiceNow Studio or manually with the platform's table, form, UI policy, ACL, and application module tools. The low-level design describes both paths.
