# Requirements: Tour Travel Request

## 1. Purpose

Provide a scoped ServiceNow application for Glide Records Music artists and crew to submit and review travel requests associated with tours, festivals, promotional appearances, recording sessions, and other business travel.

## 2. Scope and assumptions

The requirements below are derived from the existing Fluent application and its generation prompt. The application stores a request and its estimate; it does not book travel, approve requests, calculate costs, or integrate with an external travel provider.

“Anyone can read” and “anyone can submit” are interpreted as users who can access the ServiceNow instance and application. Instance guest/public access is not assumed. Instance ACL policy and organizational security requirements must be reviewed before production use.

## 3. Functional requirements

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-01 | Store requests in one table named **Travel Request** (`x_2329604_tour_tra_travel_request`). | A request can be created and retrieved in the scoped application. |
| FR-02 | Capture the trip basics: Title (required string, max 160), Purpose, Destination City (string, max 100), Departure Date (required), and Return Date (required). | The fields and required status match the design; Purpose offers Tour Leg, Festival, Promo Appearance, Recording Session, and Other. |
| FR-03 | Capture travel details: Transportation, Flight Class, Rental Car Size, and Mileage Estimate (integer). | Transportation offers Flight, Car Rental, and Personal Vehicle. Flight Class offers Economy, Premium Economy, and Business. Rental Car Size offers Compact, Mid-size, Full-size, and SUV. |
| FR-04 | Capture international travel details: International Trip, Passport Expiration Date, and Visa Required. | The two boolean fields and passport date can be stored on a request. |
| FR-05 | Capture Business Justification (required long text, max 4000) and Estimated Total Cost (decimal, scale 2). | The required justification is enforced; cost supports two decimal places. |
| FR-06 | Present fields in the data-model order and group them into Trip Basics, Travel Details, International Travel, and Justification sections. | Form sections and field order match this specification. |
| FR-07 | Show only the transportation-specific field: Flight Class for Flight, Rental Car Size for Car Rental, and Mileage Estimate for Personal Vehicle. | On load and after changing Transportation, the matching field is visible and the other two are hidden. |
| FR-08 | Show Passport Expiration Date and Visa Required only when International Trip is true. | Both fields are visible for true and hidden for false, on load and after changing the value. |
| FR-09 | Permit read and create access to users covered by the application ACLs; permit submitters to update their own requests; permit administrators to perform all CRUD operations. | ACL tests confirm read/create, own-record update, denied other-record update, and admin CRUD. |
| FR-10 | Provide a **Tour Travel** application menu with a **Travel Requests** module that opens the request list. | An authorized user can navigate from the menu to the table list. |
| FR-11 | Provide three representative demo requests. | Querystring/Berlin is an international business-class flight for a festival; The Rollbacks/Austin is a domestic personal-vehicle tour leg with mileage; Major Outage/London is an international full-size rental-car tour leg. |

## 4. Data and validation rules

Only Title, Departure Date, Return Date, and Business Justification are mandatory in the current implementation. Other fields are optional. The current implementation does not enforce:

- Return Date on or after Departure Date.
- Required/cleared values for fields hidden by a UI policy.
- Positive Mileage Estimate or non-negative Estimated Total Cost.
- Passport validity relative to travel dates or a visa requirement.

These are not silently assumed acceptance criteria. Product and travel-policy owners should decide whether they are required before implementation is extended.

## 5. Security requirements

- Access is controlled by record-level ACLs; the table disables automatic ACL creation and defines explicit rules.
- Update access is limited to the creator, with administrator override; deletion is restricted to the admin role, with administrator override.
- Read and create ACL scripts currently allow access without a role condition. Confirm the organization intends that scope, including whether guest access must be excluded.
- Do not store credentials in source control. Use an approved ServiceNow connection/profile for deployment.

## 6. Out of scope

Approvals, request lifecycle/status management, notifications, booking or expense integrations, attachments, manager assignment, reporting dashboards, and validation rules beyond the required fields and conditional field visibility.
