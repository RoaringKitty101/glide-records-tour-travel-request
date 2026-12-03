import '@servicenow/sdk/global'
import { BooleanColumn, ChoiceColumn, DateColumn, DateTimeColumn, DecimalColumn, IntegerColumn, MultiLineTextColumn, ReferenceColumn, StringColumn, Table } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'

export const x_2329604_tour_tra_travel_request = Table({
    name: travelRequestTable,
    label: 'Travel Request',
    display: 'title',
    createAccessControls: false,
    schema: {
        title: StringColumn({ label: 'Title', maxLength: 160, mandatory: true }),
        purpose: ChoiceColumn({
            label: 'Purpose',
            choices: {
                tour_leg: { label: 'Tour Leg', sequence: 1 },
                festival: { label: 'Festival', sequence: 2 },
                promo_appearance: { label: 'Promo Appearance', sequence: 3 },
                recording_session: { label: 'Recording Session', sequence: 4 },
                other: { label: 'Other', sequence: 5 },
            },
        }),
        destination_city: StringColumn({ label: 'Destination City', maxLength: 100 }),
        departure_date: DateColumn({ label: 'Departure Date', mandatory: true }),
        return_date: DateColumn({ label: 'Return Date', mandatory: true }),
        transportation: ChoiceColumn({
            label: 'Transportation',
            choices: {
                flight: { label: 'Flight', sequence: 1 },
                car_rental: { label: 'Car Rental', sequence: 2 },
                personal_vehicle: { label: 'Personal Vehicle', sequence: 3 },
            },
        }),
        flight_class: ChoiceColumn({
            label: 'Flight Class',
            choices: {
                economy: { label: 'Economy', sequence: 1 },
                premium_economy: { label: 'Premium Economy', sequence: 2 },
                business: { label: 'Business', sequence: 3 },
            },
        }),
        rental_car_size: ChoiceColumn({
            label: 'Rental Car Size',
            choices: {
                compact: { label: 'Compact', sequence: 1 },
                mid_size: { label: 'Mid-size', sequence: 2 },
                full_size: { label: 'Full-size', sequence: 3 },
                suv: { label: 'SUV', sequence: 4 },
            },
        }),
        mileage_estimate: IntegerColumn({ label: 'Mileage Estimate' }),
        international_trip: BooleanColumn({ label: 'International Trip' }),
        passport_expiration_date: DateColumn({ label: 'Passport Expiration Date' }),
        visa_required: BooleanColumn({ label: 'Visa Required' }),
        business_justification: MultiLineTextColumn({
            label: 'Business Justification',
            maxLength: 4000,
            mandatory: true,
        }),
        estimated_total_cost: DecimalColumn({ label: 'Estimated Total Cost', scale: 2 }),
        state: ChoiceColumn({
            label: 'State',
            default: 'draft',
            readOnlyOption: 'strict_read_only',
            choices: {
                draft: { label: 'Draft', sequence: 1 },
                submitted: { label: 'Submitted', sequence: 2 },
                pending_approval: { label: 'Pending Approval', sequence: 3 },
                approved: { label: 'Approved', sequence: 4 },
                rejected: { label: 'Rejected', sequence: 5 },
                returned_for_changes: { label: 'Returned for Changes', sequence: 6 },
                cancelled: { label: 'Cancelled', sequence: 7 },
            },
        }),
        requester: ReferenceColumn({
            label: 'Requester',
            referenceTable: 'sys_user',
            readOnlyOption: 'strict_read_only',
        }),
        approver: ReferenceColumn({
            label: 'Assigned Approver',
            referenceTable: 'sys_user',
            readOnlyOption: 'strict_read_only',
        }),
        manager_snapshot: ReferenceColumn({
            label: 'Manager at Submission',
            referenceTable: 'sys_user',
            readOnlyOption: 'strict_read_only',
        }),
        request_item: ReferenceColumn({
            label: 'Service Catalog Request Item',
            referenceTable: 'sc_req_item',
            readOnlyOption: 'strict_read_only',
        }),
        approval_task: ReferenceColumn({
            label: 'Approval Catalog Task',
            referenceTable: 'sc_task',
            readOnlyOption: 'strict_read_only',
        }),
        department: ReferenceColumn({
            label: 'Department',
            referenceTable: 'cmn_department',
        }),
        cost_center: ReferenceColumn({
            label: 'Cost Center',
            referenceTable: 'cmn_cost_center',
        }),
        submitted_at: DateTimeColumn({ label: 'Submitted At', readOnlyOption: 'strict_read_only' }),
        decision_comments: MultiLineTextColumn({
            label: 'Decision Comments',
            maxLength: 4000,
        }),
        integration_enabled: BooleanColumn({ label: 'Integration Enabled', default: false }),
        integration_provider: StringColumn({ label: 'Integration Provider', maxLength: 100 }),
        integration_endpoint: StringColumn({ label: 'Approved Provider Endpoint', maxLength: 2048 }),
        integration_status: ChoiceColumn({
            label: 'Integration Status',
            default: 'not_configured',
            choices: {
                not_configured: { label: 'Not Configured', sequence: 1 },
                pending: { label: 'Pending', sequence: 2 },
                sent: { label: 'Sent', sequence: 3 },
                failed: { label: 'Failed', sequence: 4 },
                retrying: { label: 'Retrying', sequence: 5 },
            },
        }),
        integration_external_reference: StringColumn({
            label: 'Provider Reference',
            maxLength: 200,
            readOnlyOption: 'strict_read_only',
        }),
        integration_idempotency_key: StringColumn({
            label: 'Integration Idempotency Key',
            maxLength: 64,
            readOnlyOption: 'strict_read_only',
        }),
    },
})

export const x_2329604_tour_tra_travel_request_transition = Table({
    name: 'x_2329604_tour_tra_travel_request_transition',
    label: 'Travel Request Transition',
    display: 'request',
    createAccessControls: false,
    schema: {
        request: ReferenceColumn({
            label: 'Travel Request',
            referenceTable: travelRequestTable,
            mandatory: true,
        }),
        from_state: StringColumn({ label: 'From State', maxLength: 40 }),
        to_state: StringColumn({ label: 'To State', maxLength: 40, mandatory: true }),
        actor: ReferenceColumn({
            label: 'Actor',
            referenceTable: 'sys_user',
            mandatory: true,
        }),
        decision: ChoiceColumn({
            label: 'Decision',
            choices: {
                submitted: { label: 'Submitted', sequence: 1 },
                approved: { label: 'Approved', sequence: 2 },
                rejected: { label: 'Rejected', sequence: 3 },
                returned: { label: 'Returned for Changes', sequence: 4 },
                cancelled: { label: 'Cancelled', sequence: 5 },
                resubmitted: { label: 'Resubmitted', sequence: 6 },
            },
        }),
        comments: MultiLineTextColumn({ label: 'Comments', maxLength: 4000 }),
        occurred_at: DateTimeColumn({ label: 'Occurred At', mandatory: true }),
    },
})

export const x_2329604_tour_tra_travel_request_traveler = Table({
    name: 'x_2329604_tour_tra_travel_request_traveler',
    label: 'Travel Request Traveler',
    display: 'traveler',
    createAccessControls: false,
    audit: true,
    schema: {
        request: ReferenceColumn({
            label: 'Travel Request',
            referenceTable: travelRequestTable,
            mandatory: true,
        }),
        traveler: ReferenceColumn({
            label: 'Traveler',
            referenceTable: 'sys_user',
            mandatory: true,
        }),
        traveler_name: StringColumn({ label: 'Traveler Name', maxLength: 160 }),
        traveler_role: ChoiceColumn({
            label: 'Traveler Role',
            default: 'primary',
            choices: {
                primary: { label: 'Primary Traveler', sequence: 1 },
                artist: { label: 'Artist', sequence: 2 },
                crew: { label: 'Crew', sequence: 3 },
                guest: { label: 'Guest', sequence: 4 },
            },
        }),
        active: BooleanColumn({ label: 'Active', default: true }),
    },
})

export const x_2329604_tour_tra_travel_request_cost = Table({
    name: 'x_2329604_tour_tra_travel_request_cost',
    label: 'Travel Request Cost',
    display: 'category',
    createAccessControls: false,
    audit: true,
    schema: {
        request: ReferenceColumn({
            label: 'Travel Request',
            referenceTable: travelRequestTable,
            mandatory: true,
        }),
        cost_type: ChoiceColumn({
            label: 'Cost Type',
            choices: {
                estimated: { label: 'Estimated', sequence: 1 },
                actual: { label: 'Actual', sequence: 2 },
            },
            mandatory: true,
        }),
        category: ChoiceColumn({
            label: 'Category',
            choices: {
                airfare: { label: 'Airfare', sequence: 1 },
                lodging: { label: 'Lodging', sequence: 2 },
                ground_transport: { label: 'Ground Transport', sequence: 3 },
                meals: { label: 'Meals', sequence: 4 },
                other: { label: 'Other', sequence: 5 },
            },
            mandatory: true,
        }),
        amount: DecimalColumn({ label: 'Amount', scale: 2, mandatory: true }),
        currency: StringColumn({ label: 'Currency', maxLength: 3, default: 'USD', mandatory: true }),
        reference: StringColumn({ label: 'Expense or Receipt Reference', maxLength: 200 }),
        notes: MultiLineTextColumn({ label: 'Notes', maxLength: 4000 }),
    },
})

export const x_2329604_tour_tra_travel_request_booking = Table({
    name: 'x_2329604_tour_tra_travel_request_booking',
    label: 'Travel Request Booking',
    display: 'request',
    createAccessControls: false,
    audit: true,
    schema: {
        request: ReferenceColumn({
            label: 'Travel Request',
            referenceTable: travelRequestTable,
            mandatory: true,
        }),
        booking_status: ChoiceColumn({
            label: 'Booking Status',
            choices: {
                not_booked: { label: 'Not Booked', sequence: 1 },
                pending: { label: 'Pending', sequence: 2 },
                booked: { label: 'Booked', sequence: 3 },
                changed: { label: 'Changed', sequence: 4 },
                cancelled: { label: 'Cancelled', sequence: 5 },
            },
            default: 'not_booked',
        }),
        provider: StringColumn({ label: 'Provider', maxLength: 100 }),
        booking_reference: StringColumn({ label: 'Provider Booking Reference', maxLength: 200 }),
        itinerary_url: StringColumn({ label: 'Itinerary Link', maxLength: 2048 }),
    },
})

export const x_2329604_tour_tra_travel_request_integration = Table({
    name: 'x_2329604_tour_tra_travel_request_integration',
    label: 'Travel Request Integration Log',
    display: 'request',
    createAccessControls: false,
    audit: true,
    schema: {
        request: ReferenceColumn({
            label: 'Travel Request',
            referenceTable: travelRequestTable,
            mandatory: true,
        }),
        provider: StringColumn({ label: 'Provider', maxLength: 100, mandatory: true }),
        operation: ChoiceColumn({
            label: 'Operation',
            choices: {
                create_request: { label: 'Create Request', sequence: 1 },
                retry_request: { label: 'Retry Request', sequence: 2 },
                cancellation: { label: 'Cancellation', sequence: 3 },
            },
        }),
        status: ChoiceColumn({
            label: 'Status',
            choices: {
                pending: { label: 'Pending', sequence: 1 },
                sent: { label: 'Sent', sequence: 2 },
                failed: { label: 'Failed', sequence: 3 },
            },
            mandatory: true,
        }),
        external_reference: StringColumn({ label: 'External Reference', maxLength: 200 }),
        idempotency_key: StringColumn({ label: 'Idempotency Key', maxLength: 64, mandatory: true }),
        attempt_count: IntegerColumn({ label: 'Attempt Count', default: 1 }),
        last_error: MultiLineTextColumn({ label: 'Last Error', maxLength: 4000 }),
        payload_summary: MultiLineTextColumn({ label: 'Payload Summary', maxLength: 4000 }),
        occurred_at: DateTimeColumn({ label: 'Occurred At', mandatory: true }),
    },
})
