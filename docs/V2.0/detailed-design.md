# V2 Detailed Design: Tour Travel Request

## 1. Solution overview

V2 Phase 1 adds lifecycle state, approval ownership, transition history, server-side validation, lifecycle email notifications, and role-based access to the existing Travel Request application. The Fluent source remains the implementation source of truth.

## 2. Lifecycle

The Travel Request table includes `Draft`, `Submitted`, `Pending Approval`, `Approved`, `Rejected`, `Returned for Changes`, and `Cancelled` states.

The lifecycle transitions are:

- Draft or Returned for Changes -> Submitted -> Pending Approval
- Pending Approval -> Approved, Rejected, or Returned for Changes
- Any state except Rejected or Cancelled may follow an explicitly permitted Cancel transition
- Returned for Changes -> Draft/Submitted workflow for resubmission

Every transition creates a Travel Request Transition record containing the request, from/to state, actor, decision, comments, and timestamp.

## 3. Approval ownership

Submission uses the signed-in requester's direct manager as the approver. The manager and approver are snapshotted on the request. Submission fails with an error when no manager is configured.

The requester is stored as a reference to `sys_user`. The initial V2 implementation does not support proxy submission or multiple travelers.

## 4. Server-side validation

The V2 before-insert/before-update business rule validates:

- Return Date is not before Departure Date.
- Estimated Total Cost is not negative.
- Mileage Estimate is not negative.
- Flight submission requires Flight Class.
- Car Rental submission requires Rental Car Size.
- Personal Vehicle submission requires Mileage Estimate.

Draft saves remain incomplete. Conditional UI visibility is not the data-integrity enforcement mechanism.

## 5. Editing and authorization

Role capabilities are:

- `x_2329604_tour_tra.requester`: creates and manages the user's own requests.
- `x_2329604_tour_tra.approver`: decides requests assigned to the approver.
- `x_2329604_tour_tra.travel_administrator`: provides operational support across requests.
- `x_2329604_tour_tra.application_administrator`: provides application-level administrative access.

Record ACLs restrict reads to the requester, assigned approver, travel administrator, or application administrator. Writes are allowed only to the appropriate requester or approver state, or to administrators.

## 6. Notifications

The business rule sends outbound email for submission confirmation, pending approval, approval, rejection, and return for changes. Messages include the travel request title/reference and omit sensitive traveler or attachment contents.

## 7. Sensitive fields

Passport numbers and passport scans are not collected. Existing passport-expiration and visa fields remain visible only according to the international-trip UI policy and are not used to determine visa eligibility.

## 8. Out of scope
The following integration and organizational features remain separately governed:

- External provider selection and provider credentials.
- Provider-specific booking policy beyond the approved REST adapter contract.
- Automatic retention/deletion periods.
- Proxy submission and traveler attributes not represented in the traveler table.

## 9. V2 requirements V2-FR-10 through V2-FR-15

### Traveler records

Each travel request can reference multiple traveler records in the `Travel Request Traveler` table. A record identifies the traveler, display name snapshot, traveler role, and active state. The traveler table inherits authorization from the parent request.

### Cost records

Estimated and actual costs are stored separately in the `Travel Request Cost` table. The categories are airfare, lodging, ground transport, meals, and other. The initial release uses USD unless a record supplies an approved three-character currency code. Estimated category amounts are totaled into the parent Estimated Total Cost field.

### Reporting

The app provides list layouts for pending approvals, upcoming trips, travelers, spend, bookings, and integration activity. These lists rely on ServiceNow record/field access controls and are intended primarily for travel administrators and application administrators.

### Booking records

Travel administrators can maintain booking status, provider, provider booking reference, and itinerary link on the `Travel Request Booking` table. The itinerary URL is treated as external untrusted reference data.

### Provider integration framework

Provider integration is disabled by default. When enabled, the parent request stores an approved provider name, approved REST-message name, status, external reference, and idempotency key. `TravelRequestIntegrationAdapter` sends a minimal JSON payload to the configured REST message and writes an integration log. Payloads exclude attachments and passport data. Failures remain retryable and are auditable.
