

# Requirements V2: Tour Travel Request

## 1. Purpose

This document proposes a second phase for the Tour Travel Request application. It turns the recommended enhancements into candidate, testable requirements while keeping the current application baseline in [requirements.md](requirements.md) unchanged.

These are proposed requirements, not implemented behavior or approved travel policy. Product, travel, finance, and security owners should confirm the open decisions in section 6 before implementation.

## 2. V2 goals

- Add a controlled request lifecycle with traceable approvals.
- Enforce travel rules on the server, not only through form visibility.
- Keep submitters and approvers informed of request progress.
- Improve cost tracking, reporting, and auditability.
- Protect personal and financial information.

## 3. Proposed functional requirements

| ID | Priority | Requirement | Acceptance criteria |
|---|---|---|---|
| V2-FR-01 | P1 | Track each request through a defined lifecycle. | A request has Draft, Submitted, Pending Approval, Approved, Rejected, and Cancelled states. Allowed state transitions are enforced; each transition records who performed it and when. |
| V2-FR-02 | P1 | Route submitted requests for approval. | Submission assigns an approver using the approved manager/travel-approval rule. The request remains Pending Approval until an authorized approver approves, rejects, or returns it for changes. The decision, approver, timestamp, and comments are retained. |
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

## 6. Decisions required before implementation

1. **Approval policy:** Who approves, how delegates and multiple approvers work, and whether approval thresholds depend on cost, purpose, or destination.
2. **Lifecycle details:** Whether “Returned for Changes” is a separate state, who can cancel, and whether rejected requests can be resubmitted.
3. **Ownership:** Whether users submit for themselves, for other travelers, or both; who may view requests across teams.
4. **Access model:** Which ServiceNow roles can submit, approve, administer, and report; whether users may read all requests or only authorized records.
5. **International-travel policy:** Passport-validity buffer, visa determination/verification, and whether passport data or documents may be stored in this system at all.
6. **Data retention:** Retention and deletion periods for requests, decisions, attachments, and actual expenses.
7. **Finance rules:** Supported currencies, cost categories, total calculation behavior, and whether actual expense reconciliation is in scope.
8. **Traveler model:** Whether multiple travelers are required in V2 and which traveler attributes are necessary.
9. **Reporting audience:** Which roles may see cost and traveler information, and what aggregate reports are required.
10. **Integration choice:** Whether booking/expense integration is desired, provider selection, data-sharing constraints, and support ownership.

## 7. Out of scope until decisions are approved

- Automatically booking or changing travel.
- A specific travel provider or expense platform.
- Storing passport numbers or passport scans by default.
- Inferring approval authority or financial thresholds not defined by the organization.
- Replacing the existing request form or changing its current baseline requirements.

## 8. Relationship to the current implementation

The current app provides request capture, conditional form visibility, record ACLs, navigation, and demo records. It does not currently implement the V2 lifecycle, approval workflow, notifications, server-side business validation, expense reconciliation, attachments policy, or reporting described here. Update the implementation and QA documentation as each proposed requirement is approved and delivered; do not treat this proposal as evidence that the feature exists.
