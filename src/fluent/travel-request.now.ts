import '@servicenow/sdk/global'
import {
    Acl,
    ApplicationMenu,
    BooleanColumn,
    ChoiceColumn,
    DateColumn,
    DecimalColumn,
    Form,
    IntegerColumn,
    MultiLineTextColumn,
    Record,
    StringColumn,
    Table,
    UiPolicy,
    default_view,
} from '@servicenow/sdk/core'

const travelRequestTable = 'x_2329604_tour_tra_travel_request'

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
    },
})

export const travelRequestForm = Form({
    table: travelRequestTable,
    view: default_view,
    sections: [
        {
            caption: 'Trip Basics',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'title', type: 'table_field' },
                        { field: 'purpose', type: 'table_field' },
                        { field: 'destination_city', type: 'table_field' },
                        { field: 'departure_date', type: 'table_field' },
                        { field: 'return_date', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Travel Details',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'transportation', type: 'table_field' },
                        { field: 'flight_class', type: 'table_field' },
                        { field: 'rental_car_size', type: 'table_field' },
                        { field: 'mileage_estimate', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'International Travel',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'international_trip', type: 'table_field' },
                        { field: 'passport_expiration_date', type: 'table_field' },
                        { field: 'visa_required', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Justification',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'business_justification', type: 'table_field' },
                        { field: 'estimated_total_cost', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

export const showFlightClass = UiPolicy({
    $id: Now.ID['travel-request-flight-class'],
    table: travelRequestTable,
    shortDescription: 'Show Flight Class for flight travel',
    conditions: 'transportation=flight',
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'flight_class', visible: true }],
})

export const showRentalCarSize = UiPolicy({
    $id: Now.ID['travel-request-rental-car-size'],
    table: travelRequestTable,
    shortDescription: 'Show Rental Car Size for car rentals',
    conditions: 'transportation=car_rental',
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'rental_car_size', visible: true }],
})

export const showMileageEstimate = UiPolicy({
    $id: Now.ID['travel-request-mileage-estimate'],
    table: travelRequestTable,
    shortDescription: 'Show Mileage Estimate for personal vehicles',
    conditions: 'transportation=personal_vehicle',
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'mileage_estimate', visible: true }],
})

export const showInternationalDetails = UiPolicy({
    $id: Now.ID['travel-request-international-details'],
    table: travelRequestTable,
    shortDescription: 'Show passport and visa details for international trips',
    conditions: 'international_trip=true',
    onLoad: true,
    reverseIfFalse: true,
    actions: [
        { field: 'passport_expiration_date', visible: true },
        { field: 'visa_required', visible: true },
    ],
})

export const travelRequestReadAcl = Acl({
    $id: Now.ID['travel-request-read'],
    type: 'record',
    table: travelRequestTable,
    operation: 'read',
    decisionType: 'allow',
    adminOverrides: true,
    script: 'answer = true;',
})

export const travelRequestCreateAcl = Acl({
    $id: Now.ID['travel-request-create'],
    type: 'record',
    table: travelRequestTable,
    operation: 'create',
    decisionType: 'allow',
    adminOverrides: true,
    script: 'answer = true;',
})

export const travelRequestWriteOwnAcl = Acl({
    $id: Now.ID['travel-request-write-own'],
    type: 'record',
    table: travelRequestTable,
    operation: 'write',
    decisionType: 'allow',
    adminOverrides: true,
    script: 'answer = current.sys_created_by == gs.getUserName();',
})

export const travelRequestDeleteAdminAcl = Acl({
    $id: Now.ID['travel-request-delete-admin'],
    type: 'record',
    table: travelRequestTable,
    operation: 'delete',
    decisionType: 'allow',
    roles: ['admin'],
    adminOverrides: true,
})

export const tourTravelMenu = ApplicationMenu({
    $id: Now.ID['tour-travel-menu'],
    title: 'Tour Travel',
    active: true,
})

export const travelRequestsModule = Record({
    $id: Now.ID['travel-requests-module'],
    table: 'sys_app_module',
    data: {
        title: 'Travel Requests',
        application: tourTravelMenu,
        link_type: 'LIST',
        name: travelRequestTable,
        active: true,
        order: 100,
    },
})

export const querystringBerlinRequest = Record({
    $id: Now.ID['demo-querystring-berlin-request'],
    $meta: { installMethod: 'demo' },
    table: travelRequestTable,
    data: {
        title: 'Querystring - Berlin Festival',
        purpose: 'festival',
        destination_city: 'Berlin',
        departure_date: '2027-06-11',
        return_date: '2027-06-14',
        transportation: 'flight',
        flight_class: 'business',
        international_trip: true,
        passport_expiration_date: '2030-05-01',
        visa_required: true,
        business_justification: 'Querystring is performing at a Berlin music festival.',
        estimated_total_cost: 2400,
    },
})

export const rollbacksAustinRequest = Record({
    $id: Now.ID['demo-rollbacks-austin-request'],
    $meta: { installMethod: 'demo' },
    table: travelRequestTable,
    data: {
        title: 'The Rollbacks - Austin Tour Leg',
        purpose: 'tour_leg',
        destination_city: 'Austin',
        departure_date: '2027-07-14',
        return_date: '2027-07-17',
        transportation: 'personal_vehicle',
        mileage_estimate: 950,
        international_trip: false,
        business_justification: 'The Rollbacks are driving to Austin for a domestic tour leg.',
        estimated_total_cost: 275,
    },
})

export const majorOutageLondonRequest = Record({
    $id: Now.ID['demo-major-outage-london-request'],
    $meta: { installMethod: 'demo' },
    table: travelRequestTable,
    data: {
        title: 'Major Outage - London Tour Leg',
        purpose: 'tour_leg',
        destination_city: 'London',
        departure_date: '2027-08-03',
        return_date: '2027-08-07',
        transportation: 'car_rental',
        rental_car_size: 'full_size',
        international_trip: true,
        passport_expiration_date: '2030-05-01',
        visa_required: true,
        business_justification: 'Major Outage is traveling to London for an international tour leg.',
        estimated_total_cost: 1900,
    },
})
