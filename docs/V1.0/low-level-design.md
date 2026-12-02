# Low-Level Design and Implementation Guide

## 1. Identifiers and source of truth

| Property | Value |
|---|---|
| Application name | Tour Travel Request |
| Scope | `x_2329604_tour_tra` |
| Table label | Travel Request |
| Table name | `x_2329604_tour_tra_travel_request` |
| Display field | `title` |
| SDK source | `src/fluent/travel-request.now.ts` |
| SDK configuration | `now.config.json` |

The Fluent source is the implementation reference. The generated registry at `src/fluent/generated/keys.ts` contains platform IDs and is maintained by SDK tooling.

## 2. Dictionary / field specification

| Order | Section | Field name | Type / configuration | Mandatory | Choice values (internal value: label) |
|---:|---|---|---|---|---|
| 1 | Trip Basics | `title` | String, max 160; display field | Yes | — |
| 2 | Trip Basics | `purpose` | Choice | No | `tour_leg`: Tour Leg; `festival`: Festival; `promo_appearance`: Promo Appearance; `recording_session`: Recording Session; `other`: Other |
| 3 | Trip Basics | `destination_city` | String, max 100 | No | — |
| 4 | Trip Basics | `departure_date` | Date | Yes | — |
| 5 | Trip Basics | `return_date` | Date | Yes | — |
| 6 | Travel Details | `transportation` | Choice | No | `flight`: Flight; `car_rental`: Car Rental; `personal_vehicle`: Personal Vehicle |
| 7 | Travel Details | `flight_class` | Choice | No | `economy`: Economy; `premium_economy`: Premium Economy; `business`: Business |
| 8 | Travel Details | `rental_car_size` | Choice | No | `compact`: Compact; `mid_size`: Mid-size; `full_size`: Full-size; `suv`: SUV |
| 9 | Travel Details | `mileage_estimate` | Integer | No | — |
| 10 | International Travel | `international_trip` | Boolean | No | — |
| 11 | International Travel | `passport_expiration_date` | Date | No | — |
| 12 | International Travel | `visa_required` | Boolean | No | — |
| 13 | Justification | `business_justification` | Multi-line text, max 4000 | Yes | — |
| 14 | Justification | `estimated_total_cost` | Decimal, scale 2 | No | — |

The table has 14 business fields (plus platform-managed system fields). The form contains the same 14 fields in this order, grouped in the four sections shown above. The schema order matches the form order.

## 3. UI policies

Configure each policy for the Travel Request table, run on load, and reverse actions when the condition becomes false.

| Policy | Condition | Actions |
|---|---|---|
| Show Flight Class for flight travel | `transportation=flight` | Set `flight_class` visible. |
| Show Rental Car Size for car rentals | `transportation=car_rental` | Set `rental_car_size` visible. |
| Show Mileage Estimate for personal vehicles | `transportation=personal_vehicle` | Set `mileage_estimate` visible. |
| Show passport and visa details for international trips | `international_trip=true` | Set `passport_expiration_date` and `visa_required` visible. |

With reverse-if-false enabled, the corresponding policy action hides its field when its condition is false. The three transportation fields should therefore be hidden when no matching transportation value is selected. Verify policy interaction on the target ServiceNow release.

## 4. ACL specification

Create record ACLs for the table:

| Operation | Decision | Role / condition | Admin override |
|---|---|---|---|
| Read | Allow | Script: `answer = true;` | Yes |
| Create | Allow | Script: `answer = true;` | Yes |
| Write | Allow | Script: `answer = current.sys_created_by == gs.getUserName();` | Yes |
| Delete | Allow | `admin` role | Yes |

No automatic table ACLs are requested by the table declaration. In a manual build, verify ACL evaluation order and existing inherited/application ACLs. Confirm that user identity values used for ownership behave as expected in the target instance.

## 5. Application navigation and sample records

- Create active Application Menu **Tour Travel**.
- Create active **Travel Requests** module under it, `link_type = LIST`, table/name `x_2329604_tour_tra_travel_request`, order `100`.
- Add these demo records (the SDK marks them for demo installation):

| Title | Purpose | Destination | Transportation | Key details |
|---|---|---|---|---|
| Querystring - Berlin Festival | Festival | Berlin | Flight | 2027-06-11 to 2027-06-14; business class; international; passport and visa required; estimated cost 2400. |
| The Rollbacks - Austin Tour Leg | Tour Leg | Austin | Personal Vehicle | 2027-07-14 to 2027-07-17; domestic; mileage 950; estimated cost 275. |
| Major Outage - London Tour Leg | Tour Leg | London | Car Rental | 2027-08-03 to 2027-08-07; full-size; international; passport and visa required; estimated cost 1900. |

## 6. Build and SDK implementation

From the repository root:

```powershell
npm run build
```

The npm scripts also expose `npm run transform`, `npm run types`, and `npm run deploy`. Use `npm run deploy` only after confirming the SDK connection is configured for the intended instance. The repository does not include credentials or instance URLs.

## 7. Manual Studio / traditional-tool implementation sequence

1. Select the `x_2329604_tour_tra` application scope.
2. Create the Travel Request table with the specified name and title display field.
3. Add the dictionary fields in the table above, preserving choice values, labels, lengths, types, and mandatory flags.
4. Configure the form sections and field ordering to match the table above.
5. Add the four UI policies and their field visibility actions.
6. Add and test the four record ACLs; review pre-existing inherited ACLs and instance security policy.
7. Create the Tour Travel application menu and Travel Requests list module.
8. Add the sample records only where demo data is appropriate.
9. Execute the QA cases and record results in a non-production instance before promotion.

Studio and classic platform navigation varies by ServiceNow release. Keep all records in the application scope and verify each record's application association.

## 8. Not implemented

Date relationship checks, non-negative value checks, server-side transport-specific validation, automatic clearing of hidden fields, approvals, notifications, and booking integrations are absent. Do not infer these from form visibility or the presence of demo values.
