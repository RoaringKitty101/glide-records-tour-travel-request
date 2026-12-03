# V3.0 QA Test Cases: Catalog Approval

| ID | Scenario | Expected result |
|---|---|---|
| V3-QA-01 | Submit a valid Travel Request for a requester with a configured manager. | Request enters Pending Approval; exactly one RITM is created for the requester and linked in `request_item`. |
| V3-QA-02 | Allow the catalog fulfillment Flow to process the RITM. | Exactly one SCTASK is created, linked to the RITM, assigned to the manager captured on the Travel Request, and linked in `approval_task`. |
| V3-QA-03 | Approve the SCTASK using its native approval record as the assigned manager. | SCTASK approval is approved and the Travel Request becomes Approved. |
| V3-QA-04 | Reject the SCTASK using its native approval record as the assigned manager. | SCTASK approval is rejected and the Travel Request becomes Rejected. |
| V3-QA-05 | Update an unrelated field on a Travel Request that already has an RITM. | No additional RITM or approval task is created. |
| V3-QA-06 | Attempt to approve, reject, or return a V3-linked request directly through its Travel Request record. | Direct decision actions are unavailable; non-admin server-side updates are rejected unless they match the linked SCTASK's native decision. |
| V3-QA-07 | Submit without a configured direct manager. | Submission is rejected by the existing V2 validation; no RITM or SCTASK is created. |
| V3-QA-08 | Process a legacy pending request with no linked RITM. | Existing V2 direct approval actions remain available. |

## Execution status

The V3 Catalog Approval ATF suite was run on the confirmed non-production PDI on 2026-12-02: **1 passed, 0 failed, 0 errors, 0 skipped**. The V2 Regression suite also passed: **3 passed, 0 failed, 0 errors, 0 skipped**.

- [V3 Catalog Approval suite result](https://dev497300.service-now.com/sys_atf_test_suite_result.do?sys_id=7069baaf83749f1046bca4d0deaad3d4)
- [V2 Regression suite result](https://dev497300.service-now.com/sys_atf_test_suite_result.do?sys_id=db4932af83749f1046bca4d0deaad3ef)

The ATF suite exercises RITM/task creation, manager assignment, the native approval path, approval-to-request synchronization, and duplicate-order prevention. It covers the approve path only; rejection, direct-decision denial, no-manager behavior, and legacy requests without an RITM remain manual verification items. The ATF script updates the native approval record in its test context and does not impersonate the assigned manager.
