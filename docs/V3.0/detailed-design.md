# V3.0 Detailed Design: Catalog Approval

## Scope

V3 adds a Service Catalog request and a native manager approval task to the existing Travel Request submission path. The V2 direct-manager assumption remains in effect: the manager captured in `manager_snapshot` and `approver` at submission is the sole approver.

## Tour Travel Operations workspace

The `Tour Travel Operations` workspace is available at `/now/tour-travel-operations/home` after installation. Its list navigation is organized into:

- **Approvals:** pending Travel Requests and manager approval SCTASKs.
- **Travel Requests:** all requests and approved trips.
- **Operations:** travelers, costs, bookings, and integration activity.

Approvers can see the approval and request lists. Travel administrators, application administrators, and ServiceNow administrators can also see the supporting operations lists. A `ux_route` ACL restricts workspace-route access to those roles. List applicability controls navigation visibility only; existing table ACLs continue to control which records a user can read.

## Processing

1. The V2 server-side submission rule validates the Travel Request, captures the manager, and changes the state to `pending_approval`.
2. The `Tour Travel Request - Create Catalog Request` Flow runs only when the request is pending and has no linked RITM. It orders the dedicated, non-searchable `Tour Travel Request` catalog item for the requester, includes the originating Travel Request in a hidden catalog variable, then stores the created RITM reference on the Travel Request.
3. The catalog item's `Tour Travel Request - Manager Approval` Flow reads the hidden Travel Request variable, creates an `sc_task` linked to the RITM and assigned to the captured approver, and stores the SCTASK reference on the Travel Request.
4. The Flow's native **Ask For Approval** action creates approval records for that SCTASK and waits for the manager's decision. The resulting `approved` or `rejected` value is synchronized to the Travel Request.

The Travel Request stores both `request_item` and `approval_task` references for navigation and idempotency. The submission Flow's `request_itemISEMPTY` condition prevents ordinary updates from creating another RITM.

## Decision enforcement

For V3-linked requests, requester-facing approval, rejection, and return actions are hidden. The server-side lifecycle rule accepts a manager decision only when it matches the linked SCTASK's RITM, assignee, and native `approval` value. Administrators retain their existing support override. Requests without an RITM retain the V2 direct approval actions.

## Assumptions and limitations

- One RITM and one manager approval SCTASK are created for the initial submission. Returning a V3-linked request for changes and restarting its approval is not implemented in this phase.
- The native SCTASK approval supports approve or reject; the V2 return-for-changes action remains available only for requests without an RITM.
- Cancelling a Travel Request does not automatically cancel its RITM, SCTASK, or pending native approval.
- The flows run as system so they can create and link the catalog records. The server-side decision check still validates the task's manager, RITM, and approval result.

## Deployment and verification

V3 and the Tour Travel Operations workspace were deployed to the confirmed non-production PDI on 2026-12-02. The SDK build and installation completed; the installer reported both Flows activated. The latest V3 Catalog Approval ATF suite passed with 1 test passed, 0 failed, and 0 errors. The latest V2 Regression suite passed with 3 tests passed, 0 failed, and 0 errors. The workspace route and role-specific list visibility were not visually verified in this run and remain manual checks.

- [Latest V3 Catalog Approval suite result](https://dev497300.service-now.com/sys_atf_test_suite_result.do?sys_id=2bbc03e383389f1046bca4d0deaad32e)
- [Latest V2 Regression suite result](https://dev497300.service-now.com/sys_atf_test_suite_result.do?sys_id=f39c07a383389f1046bca4d0deaad3e7)
