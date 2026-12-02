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

## Instance-level automation (ATF)

The repository does not currently define ServiceNow Automated Test Framework (ATF) records. Use the [QA cases](qa-test-cases.md) as the test design when creating ATF tests in a development instance. Recommended ATF suites:

1. **Travel Request form** — required fields, section/field order, choice options, and field visibility for each transportation and international state.
2. **Travel Request CRUD / ACL** — execute as User A, User B, and Admin; verify own-record and other-record update/delete permissions.
3. **Travel Request sample data** — verify the three demo records when demo installation is enabled.

Use synthetic test records and a cleanup step that deletes only records created by the test. ACL tests must run as distinct test users with the intended roles. Confirm the behavior in the target release; ATF impersonation and step availability depend on instance configuration and license.

## Installation safety

The validation script is intentionally build-only. For installation, first verify the SDK's configured connection and target scope, then use the package's existing command:

```powershell
npm run deploy
```

Do not run installation against production as part of a local validation job. Require the normal review, change approval, and promotion path for the organization.
