# Automation and Test Execution

## Local SDK validation

`docs/scripts/validate.ps1` runs the repository's SDK build and returns a failing exit code if the build fails:

```powershell
powershell -ExecutionPolicy Bypass -File .\docs\scripts\validate.ps1
```

Or run the same build directly:

```powershell
npm run build
```

The script does not connect to a ServiceNow instance, deploy application metadata, or mutate the source tree intentionally. Run it from any directory; it locates the repository relative to the script.

The repository does not currently include a local automated unit/integration test runner. A successful SDK build validates Fluent source compilation and metadata generation; it does not prove that business rules, ACLs, notifications, provider REST messages, or form behavior work in a ServiceNow instance.

## Instance-level automation (ATF)

ATF definitions are authored in Fluent source:

- `src/fluent/atf-tests.now.ts` defines the automated ATF cases.
- `src/fluent/atf-test-suites.now.ts` groups them in **Tour Travel Request - V2 Regression** and **Tour Travel Request - V3 Catalog Approval**.

The V2 suite covers server-side date/cost/mileage validation, multiple travelers, separate estimated and actual costs, booking metadata, scoped test cleanup, and the disabled-provider integration guard. The V3 suite submits a synthetic Travel Request, verifies one linked RITM and manager-assigned SCTASK, approves the native task approval, verifies state synchronization, and cleans up created records. Use the [V1.0 QA cases](V1.0/qa-test-cases.md), [V2.0 QA cases](V2.0/qa-test-cases.md), and [V3.0 QA cases](V3.0/qa-test-cases.md) for additional coverage. Recommended suites:

1. **Travel Request form** — required fields, section/field order, choice options, and field visibility for each transportation and international state.
2. **Lifecycle and approvals** — exercise submit, manager resolution, no-manager errors, approve, reject, return, resubmission, cancellation, transition history, and notification recipients.
3. **Server-side validation** — test date ordering, negative mileage/cost, and required transportation-specific data through both UI and non-UI writes.
4. **Travel Request CRUD / ACL** — execute as requester A, requester B, assigned approver, travel administrator, application administrator, and Admin; verify access to own/assigned/other records and state-dependent writes.
5. **Travelers, costs, and reporting** — add multiple travelers; verify request-level access; test estimated and actual cost separation, estimated totals, currency, and report/list access.
6. **Bookings and integrations** — verify booking status/reference/itinerary data; use a test REST endpoint or mock only, confirm idempotent retries, provider failures, and integration audit records.
7. **Travel Request sample data** — verify the three demo records when demo installation is enabled.

Use synthetic test records and a cleanup step that deletes only records created by the test. The checked-in V2 suite uses unique synthetic titles and cleans up only rows linked to its own request IDs/prefixes. ACL tests must run as distinct test users with the intended roles. Confirm the behavior in the target release; ATF impersonation and step availability depend on instance configuration and license.

Run the deployed suites with the SDK CLI:

```powershell
npx now-sdk cicd testsuite run --test-suite-name 'Tour Travel Request - V2 Regression'
npx now-sdk cicd testsuite run --test-suite-name 'Tour Travel Request - V3 Catalog Approval'
```

Provider-integration tests must run against an approved non-production endpoint with synthetic data. Do not configure production provider credentials or endpoints as part of local validation. Verify that payloads exclude attachments, passport identifiers, and other sensitive content.

## Current test status

- **Local:** `docs/scripts/validate.ps1` / `npm run build` is available and build-only.
- **ServiceNow instance (2026-12-02):** The updated application, including the Tour Travel Operations workspace, was installed to the confirmed non-production PDI `https://dev497300.service-now.com`; the installer reported 2/2 Flows activated. V2 Regression passed (3 passed, 0 failed, 0 errors): [latest suite result](https://dev497300.service-now.com/sys_atf_test_suite_result.do?sys_id=f39c07a383389f1046bca4d0deaad3e7). V3 Catalog Approval passed (1 passed, 0 failed, 0 errors): [latest suite result](https://dev497300.service-now.com/sys_atf_test_suite_result.do?sys_id=2bbc03e383389f1046bca4d0deaad32e). The workspace route was installed but not visually verified in the browser during this run; role-specific route/list checks remain manual.
- **External integration:** No provider is selected or configured by default. The integration adapter requires an approved provider REST Message and must be tested separately in a non-production environment.

## Installation safety

The validation script is intentionally build-only. For installation, first verify the SDK's configured connection and target scope, then use the package's existing command:

```powershell
npm run deploy
```

Do not run installation against production as part of a local validation job. Require the normal review, change approval, and promotion path for the organization.
