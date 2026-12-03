# Requirements V2: Tour Travel Request

## 1. Purpose

This document proposes a second phase for the Tour Travel Request application. It turns the recommended enhancements into candidate, testable requirements while keeping the current application baseline in [V1.0 requirements](../V1.0/requirements.md) unchanged.

These are proposed requirements and working implementation assumptions, not implemented behavior or approved organizational policy. Section 6 records the defaults to use for initial V2 implementation; organization owners should review them before production rollout.

## 2. V2 goals

- Add a controlled request lifecycle with traceable approvals.
- Enforce travel rules on the server, not only through form visibility.
- Keep submitters and approvers informed of request progress.
- Improve cost tracking, reporting, and auditability.
- Protect personal and financial information.

## 3. Proposed functional requirements

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| V2-FR-01 | P1 | Track each request through a defined lifecycle. | A request has Draft, Submitted, Pending Approval, Approved, Rejected, Returned for Changes, and Cancelled states. Allowed state transitions are enforced; each transition records who performed it and when. |
| V2-FR-02 | P1 | Route submitted requests for approval. | Submission assigns the requester's direct manager as its single approver. The request remains Pending Approval until that approver approves, rejects, or returns it for changes. The decision, approver, timestamp, and comments are retained. |
| V2-FR-03 | P1 | Restrict editing based on request state. | Submitters can edit drafts and requests returned for changes. Submitted, pending, approved, rejected, and cancelled requests cannot be edited by submitters except through an explicitly permitted transition. Administrators retain approved support access. |
| V2-FR-04 | P1 | Validate dates and monetary/numeric inputs server-side. | Saving or submitting a request with Return Date before Departure Date, negative Estimated Total Cost, or negative Mileage Estimate is rejected with a field-specific error. Validation runs for UI and non-UI writes. |
| V2-FR-05 | P1 | Validate transportation-specific details on submission. | A Flight request requires Flight Class; a Car Rental request requires Rental Car Size; a Personal Vehicle request requires Mileage Estimate. Irrelevant values are not used to satisfy another transportation mode. |
| V2-FR-06 | P1 | Notify request participants about lifecycle events. | The submitter receives confirmation of submission and notice of approval, rejection, or return for changes. The assigned approver receives a pending-approval notification. Notifications include a request reference and summary, link to the record, and do not expose sensitive document contents. |
| V2-FR-07 | P1 | Provide role-based access to requests. | Configured roles distinguish submitters, approvers, travel administrators, and application administrators. Tests confirm permitted access to create/read/update/approve/delete operations, including attempts to access another user's records. |
| V2-FR-08 | P1 | Protect sensitive traveler data and documents. | Passport numbers and other highly sensitive identifiers are not added to general-purpose request fields. Attachments are limited to authorized users, use approved retention rules, and are not exposed through notifications or reports. |
| V2-FR-09 | P2 | Capture organizational ownership and approval context. | A request can identify the requester, traveler's manager, department, and cost center using approved references. The approver and relevant organizational values are captured or snapshotted for audit when the request is submitted. |
| V2-FR-10 | P2 | Support multiple travelers on one trip. | A request can associate one or more travelers, and each traveler can be identified in the request and reporting. Authorization prevents users from seeing traveler details outside their approved access. |
| V2-FR-11 | P2 | Break down estimated travel costs. | Users can enter cost estimates for approved categories such as airfare, lodging, ground transport, meals, and other. The total is calculated or validated against the category amounts, with currency handled consistently. |
| V2-FR-12 | P2 | Record actual costs after travel. | Authorized users can enter actual costs and supporting references after a trip. Estimated and actual amounts remain distinguishable and are auditable. |
| V2-FR-13 | P2 | Provide operational and spend reporting. | Authorized users can report on pending approvals, upcoming trips, estimated and actual spend, and travel by date, purpose, destination, department, or cost center. Reports honor record and field access controls. |
| V2-FR-14 | P3 | Track booking and itinerary information. | Authorized travel staff can record booking status, provider/reference, and itinerary link without treating an unverified external link as trusted content. Booking data is associated with the relevant request and access-controlled. |
| V2-FR-15 | P3 | Integrate with an approved travel or expense provider. | If an integration is approved, requests are exchanged using an authenticated, least-privilege integration identity; failures are visible and retryable; duplicate submissions are prevented; and integration activity is auditable. No provider or booking is assumed by this requirement. |
| V2-FR-16 | P2 | Provide automated regression coverage. | Automated tests cover lifecycle transitions, server-side validation, approval decisions, notifications, and role-based access. Tests use synthetic records, run in a non-production instance, and clean up only records they created. |

## 4. Proposed validation rules

At minimum, enforce the following rules on the server:

- Return Date must be on or after Departure Date.
- Estimated Total Cost and Mileage Estimate must be zero or greater when provided.
- The field required for the selected transportation type must be populated before submission.
- A non-applicable transportation value must not be used to pass validation for the selected type.
- Passport expiration and visa information must follow the travel organization's approved international-travel rules.
- Conditional visibility is a form usability feature only; it is not a substitute for server-side validation.

The behavior for saving incomplete drafts may differ from submitting a request. Drafts should allow incomplete information unless product owners explicitly require otherwise.

## 5. Suggested delivery phases

### Phase 1: Safe request processing

Implement lifecycle and approvals (V2-FR-01 through V2-FR-03), server-side validation (V2-FR-04 and V2-FR-05), notifications (V2-FR-06), access controls (V2-FR-07 and V2-FR-08), and focused automated regression tests (V2-FR-16).

### Phase 2: Organizational and financial tracking

Add organizational references and traveler support (V2-FR-09 and V2-FR-10), cost categories and actual costs (V2-FR-11 and V2-FR-12), then access-controlled reporting (V2-FR-13).

### Phase 3: Booking integrations

Add booking tracking and any approved provider integration (V2-FR-14 and V2-FR-15) only after provider selection, data-sharing review, and operational ownership are established.

## 6. Working assumptions for initial implementation

Use these defaults to make the requirements implementable. They are conservative starting points, not statements of existing company policy. Confirm them with the relevant owners before production rollout.

1. **Approval policy:** The requester's direct manager is the single approver, resolved when the request is submitted and recorded on the request for audit. There are no cost-, purpose-, or destination-based thresholds, secondary approvers, or delegated approvals in the initial release. If no manager is configured, submission fails with a clear error for the requester or an administrator to resolve.
2. **Lifecycle:** Use Draft, Submitted, Pending Approval, Approved, Rejected, Returned for Changes, and Cancelled. Submission moves a draft through Submitted to Pending Approval. The approver may approve, reject, or return it with comments. A returned request may be edited and resubmitted; rejection is final, and a new request is required to try again. A requester may cancel before the trip begins; the cancellation and actor are recorded. Each transition records its actor and timestamp.
3. **Ownership:** A request is submitted for the signed-in user, who is also the sole traveler in the initial release. Proxy submission and multiple travelers are deferred. Users may read their own requests; approvers may read requests assigned to them; travel administrators may access all requests for operational support.
4. **Access model:** Require authentication and application authorization; do not allow guest/public access. Define separate requester, approver, and travel-administrator capabilities, with ServiceNow administrators retaining support access. Enforce access on the server for records and sensitive fields, not just through form visibility.
5. **International travel:** Do not collect passport numbers or passport scans. Keep the existing passport-expiration and visa-required fields only for international trips, and restrict them to the traveler, assigned approver, and travel administrators. The traveler supplies visa information; the application does not determine visa eligibility. Do not enforce a passport-validity buffer until the travel organization supplies a rule.
6. **Data retention:** Follow the organization's existing ServiceNow retention and deletion schedule. Do not add automatic deletion or a new retention duration in the initial release; retain transition history and apply the same approved schedule to attachments and expense data if those are added later.
7. **Finance rules:** Use the instance's configured base currency, with no currency conversion in the initial release. Estimate categories are airfare, lodging, ground transport, meals, and other; estimated total equals their sum. Actual expense entry and reconciliation are deferred to a later phase.
8. **Traveler model:** Support one traveler per request initially, with the requester as traveler. Defer multiple travelers and additional traveler attributes until Phase 2; retain requester, manager, department, and cost center references where available and snapshot the approver and organizational context at submission.
9. **Reporting audience:** Limit detailed request, traveler, and cost reports to travel administrators and ServiceNow administrators. Approvers see only requests assigned to them; requesters see only their own. Reports must honor the same record and field access controls.
10. **Integrations:** Do not integrate with a booking or expense provider in the initial release. Treat provider selection, data-sharing review, credentials, operational support, and retry behavior as prerequisites for a separately approved integration.

## 7. Out of scope for the initial implementation

- Automatically booking or changing travel.
- A booking or expense provider integration.
- Storing passport numbers or passport scans by default.
- Multiple approvers, delegated approvals, and approval thresholds.
- Proxy submission and multiple travelers per request.
- Replacing the existing request form or changing its current baseline requirements.

## 8. Relationship to the current implementation

The baseline description in this proposal records the application state when V2 was drafted; it is not a statement of the current implementation. V2 Fluent source subsequently added lifecycle and approval handling, server-side validation, notifications, access controls, related traveler/cost/booking data, an integration framework, and ATF coverage. V3 adds the catalog approval path. See the [V2 detailed design](detailed-design.md), [V2 QA cases](qa-test-cases.md), and [V3 detailed design](../V3.0/detailed-design.md) for implemented scope and verification status. Passing the listed ATF suites does not establish that every proposed V2 requirement has been implemented or verified.
