# V2 QA Test Cases: Tour Travel Request

Run these cases against synthetic records in a non-production instance.

| ID | Case | Expected result |
|---|---|---|
| V2-QA-01 | Insert a draft request | The state is Draft and the requester is the signed-in user. |
| V2-QA-02 | Submit a valid draft when the requester has a manager | The state becomes Pending Approval and the approver/manager snapshot is populated. |
| V2-QA-03 | Submit a valid draft when the requester has no manager | Submission is aborted with a clear manager-required error. |
| V2-QA-04 | Set Return Date before Departure Date through the form or API | The save is rejected with a field-specific error. |
| V2-QA-05 | Set Estimated Total Cost to a negative value | The save is rejected. |
| V2-QA-06 | Set Mileage Estimate to a negative value | The save is rejected. |
| V2-QA-07 | Submit Flight without Flight Class | Submission is aborted. |
| V2-QA-08 | Submit Car Rental without Rental Car Size | Submission is aborted. |
| V2-QA-09 | Submit Personal Vehicle without Mileage Estimate | Submission is aborted. |
| V2-QA-10 | A submitter edits their own Draft or Returned for Changes record | Editing is permitted. |
| V2-QA-11 | A submitter edits another user's record | The write is denied. |
| V2-QA-12 | A submitter edits a Submitted, Pending Approval, Approved, Rejected, or Cancelled record | The write is denied. |
| V2-QA-13 | The assigned approver approves Pending Approval | The state becomes Approved and a transition and approval notification are recorded. |
| V2-QA-14 | The assigned approver rejects Pending Approval | The state becomes Rejected and the rejection notification is sent. |
| V2-QA-15 | The assigned approver returns Pending Approval for changes | The state becomes Returned for Changes and the requester is notified. |
| V2-QA-16 | A non-assigned user approves a pending request | The decision is denied. |
| V2-QA-17 | A requester cancels a valid pre-trip request | The state becomes Cancelled and a transition is recorded. |
| V2-QA-18 | A user reads an unassigned request | Read access is denied unless the user is an administrator or travel administrator. |
| V2-QA-19 | A travel administrator reads and administers a request | Operational access is allowed. |
| V2-QA-20 | An unauthenticated or guest user creates a request | The create operation is denied. |
| V2-QA-21 | Lifecycle transition history is inspected | Each allowed transition lists actor, timestamps, comments, from-state, and to-state. |
| V2-QA-22 | Automated tests clean up synthetic records | Only records created by the test run are removed. |
| V2-QA-23 | Add more than one traveler to a request | Each traveler record is associated with the request and inherits authorized access. |
| V2-QA-24 | A requester sees a traveler record for another request | Read access is denied. |
| V2-QA-25 | Enter estimated cost categories | Each non-negative category amount is retained and its estimated sum updates the request total. |
| V2-QA-26 | Enter negative estimated or actual cost | The cost save is rejected. |
| V2-QA-27 | Enter an actual cost with a supporting reference | The actual cost remains distinguishable from estimates and is retained as audited data. |
| V2-QA-28 | Travel administrator opens pending approvals, trip, traveler, and spend lists | The lists show authorized operational records and controls. |
| V2-QA-29 | A travel administrator adds a booking record | Provider, booking reference, status, and itinerary link are retained and linked to the request. |
| V2-QA-30 | An itinerary link is displayed | The application treats it as an external reference and does not execute or trust it. |
| V2-QA-31 | Integration is disabled | Sending creates no provider call and remains Not Configured or Failed as appropriate. |
| V2-QA-32 | Integration is enabled without provider details | Submission fails validation or remains Failed with an auditable error. |
| V2-QA-33 | Provider accepts an integration submission | Status becomes Sent and external reference and idempotency key are retained. |
| V2-QA-34 | Provider rejects or times out | Status becomes Retrying/Failed and the integration log records the error and attempt. |
| V2-QA-35 | The same integration request is retried | The idempotency key remains unchanged, preventing duplicate provider submissions. |
