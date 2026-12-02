# QA Test Cases

## 1. Test setup

- Run the SDK build and install into a disposable development/PDI instance.
- Use one ordinary authenticated user as **User A**, another as **User B**, and an administrator as **Admin**.
- Ensure no unrelated inherited ACL or instance policy changes the intended test result; document any such dependency.
- Use a new request per test where record state could affect another case.

## 2. Functional and form tests

| ID | Scenario / steps | Expected result |
|---|---|---|
| QA-001 | Open the Travel Requests module from Tour Travel. | The module is present and opens the Travel Request list. |
| QA-002 | Start a new record and inspect section names and field order. | Sections appear as Trip Basics, Travel Details, International Travel, Justification; fields and ordering match the low-level design. |
| QA-003 | Save with Title, Departure Date, Return Date, and Business Justification blank. | Save is blocked and required fields are identified. |
| QA-004 | Enter valid values for the required fields and save. | Record is saved and can be reopened with entered values. |
| QA-005 | Inspect Purpose options. | Tour Leg, Festival, Promo Appearance, Recording Session, Other are available with the expected labels. |
| QA-006 | Select Flight on a new form and on an existing form. | Flight Class is visible; Rental Car Size and Mileage Estimate are hidden. |
| QA-007 | Change Transportation from Flight to Car Rental, then Personal Vehicle. | Only Rental Car Size is visible for Car Rental; only Mileage Estimate is visible for Personal Vehicle. |
| QA-008 | Clear Transportation or load a record with no transportation value. | Flight Class, Rental Car Size, and Mileage Estimate are hidden. |
| QA-009 | Toggle International Trip from false to true and back. | Passport Expiration Date and Visa Required appear for true and are hidden for false. |
| QA-010 | Enter optional values including a cost with cents, save, and reopen. | Values persist; Estimated Total Cost accepts/stores two decimal places. |
| QA-011 | Review the three demo records. | The sample artists, locations, travel modes, dates, international details, and estimates match the low-level design. |

## 3. Access-control tests

| ID | Scenario / steps | Expected result |
|---|---|---|
| QA-ACL-01 | As User A, read a request. | Read succeeds under the current allow-read policy. |
| QA-ACL-02 | As User A, create a request. | Create succeeds under the current allow-create policy. |
| QA-ACL-03 | As User A, update a request created by User A. | Update succeeds. |
| QA-ACL-04 | As User B, attempt to update User A's request. | Update is denied. |
| QA-ACL-05 | As User B, attempt to delete User A's request. | Delete is denied. |
| QA-ACL-06 | As Admin, create, read, update, and delete a disposable request. | All four operations succeed. |
| QA-ACL-07 | Review effective access for an unaffiliated authenticated account and guest context if enabled. | Results match the organization's explicitly approved meaning of “anyone”; unexpected exposure is a release blocker. |

## 4. Boundaries and known gaps

The following are characterization checks, not requirements currently implemented. Record actual behavior and do not fail this release solely for behavior that product owners have not approved:

- Departure date after return date.
- Negative mileage or estimated cost.
- Missing flight class, rental size, or mileage when the corresponding field is hidden.
- International trip without passport/visa details.

If owners decide these cases must be rejected, add explicit requirements, server-side validation, and new regression tests. UI hiding alone does not satisfy those controls.

## 5. Execution record

For each run, record instance/release, build or application version, tester, date, case ID, Pass/Fail/Blocked, and evidence/reference. Do not place credentials or passport numbers in test evidence. Use synthetic data only.
