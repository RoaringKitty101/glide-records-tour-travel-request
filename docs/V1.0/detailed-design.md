# Detailed Design: Tour Travel Request

## 1. Solution overview

The application is a scoped ServiceNow app (`x_2329604_tour_tra`) whose metadata is authored with the ServiceNow SDK Fluent APIs in `src/fluent/travel-request.now.ts`. The SDK build compiles the metadata for installation in an instance. The runtime data store is the scoped table `x_2329604_tour_tra_travel_request`.

The interaction is a standard ServiceNow record lifecycle:

1. A user opens the Travel Requests list from the Tour Travel menu.
2. The user creates or opens a Travel Request record.
3. The form presents four ordered sections.
4. Client-side UI policies display the fields relevant to the selected transportation and international-trip state.
5. Record ACLs authorize reads, inserts, updates, and deletes.

No separate service, integration, or external database is part of the current design.

## 2. Logical components

| Component | Responsibility | Current implementation |
|---|---|---|
| Scoped table | Persist trip and justification data | `Table` declaration with 14 business fields; display field is `title`. |
| Record form | Capture data in a predictable order | `Form` with four one-column sections in required order. |
| UI policies | Reduce irrelevant form fields | Four on-load policies, reversed when the condition is false. |
| ACLs | Enforce record operations | Explicit read, create, own-write, and admin-delete ACLs. |
| Application navigation | Provide list entry point | Active Application Menu and `sys_app_module` list module. |
| Demo records | Provide example data | Three `Record` declarations marked with `installMethod: 'demo'`. |

## 3. Data design

The table stores trip identity and dates, transportation-specific details, international-travel details, a required business justification, and an estimated cost. Choice values use stable internal values (for example `car_rental`) and display labels (for example **Car Rental**). The title is the table's display field.

Field types, choices, lengths, mandatory status, and decimal precision are enumerated in the [low-level design](low-level-design.md). No reference fields, workflow state, approval fields, or audit-specific business fields are added by this application source.

## 4. Form behavior

The form sections and field order follow the requirements exactly. Transportation policies are mutually exclusive in effect:

| Condition | Visible field | Fields hidden by the reverse condition |
|---|---|---|
| Transportation is Flight | Flight Class | Rental Car Size, Mileage Estimate |
| Transportation is Car Rental | Rental Car Size | Flight Class, Mileage Estimate |
| Transportation is Personal Vehicle | Mileage Estimate | Flight Class, Rental Car Size |

The international policy shows Passport Expiration Date and Visa Required when International Trip is true and hides them otherwise. The implementation uses UI visibility only; it does not clear a hidden field or enforce server-side conditional validation.

## 5. Access control design

The implementation has `createAccessControls: false`, so the explicit ACL declarations are central to table access. The current policy is:

| Operation | Rule | Administrator behavior |
|---|---|---|
| Read | Allow script returns true | Admin override enabled |
| Create | Allow script returns true | Admin override enabled |
| Write | Allow only when `current.sys_created_by == gs.getUserName()` | Admin override enabled |
| Delete | Allow the `admin` role | Admin override enabled |

The create/read policy is broad and is not equivalent to a public internet endpoint; actual access is subject to instance authentication and other platform controls. The app owner must confirm whether any additional roles, domain separation, or sensitive-field restrictions are needed.

## 6. Navigation and demo data

The active **Tour Travel** menu contains one **Travel Requests** module configured as a list link to the scoped table. Three demo records cover international air travel, domestic personal-vehicle travel, and international rental-car travel. Demo records should be treated as sample data and removed or retained according to the target instance's demo-data policy.

## 7. Deployment and implementation options

### SDK / ServiceNow Studio source workflow

Keep the Fluent source as the source of truth. Build with `npm run build`, review the generated changes, then install using the SDK connection configured for the intended development or PDI instance. Promote through the organization's normal update-set/application-repository process. Do not edit `src/fluent/generated/keys.ts` manually.

### Traditional ServiceNow configuration workflow

In the scoped application, create the table and dictionary fields, arrange the form, create the UI policies and record ACLs, and add the application menu/module using the exact definitions in the low-level design. Create demo records only in a development/demo instance. If manually configured records are later imported back into SDK source, reconcile them to prevent two competing sources of truth.

ServiceNow navigation labels vary by release and role. Use the application scope selector and the platform's table, form layout, UI policy, access-control, and application menu/module configuration tools rather than relying on a particular menu label.

## 8. Operational and security considerations

- Verify application scope and target instance before every installation.
- Restrict write access and confirm the intentionally broad read/create behavior with the ServiceNow security owner.
- UI policies are a usability mechanism, not authorization or data-integrity controls.
- The application has no automated date-order, cost-range, or passport/visa business validation.
- This repository does not establish that a target instance has the same metadata or ACLs as the source; validate the installed app in the target instance.
