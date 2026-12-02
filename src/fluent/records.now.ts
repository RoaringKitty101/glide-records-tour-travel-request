import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'
import { tourTravelMenu } from './application-menu.now'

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

export const travelRequestTravelersModule = Record({
    $id: Now.ID['travel-request-travelers-module'],
    table: 'sys_app_module',
    data: {
        title: 'Travelers',
        application: tourTravelMenu,
        link_type: 'LIST',
        name: 'x_2329604_tour_tra_travel_request_traveler',
        active: true,
        order: 200,
    },
})

export const travelRequestCostsModule = Record({
    $id: Now.ID['travel-request-costs-module'],
    table: 'sys_app_module',
    data: {
        title: 'Travel Costs',
        application: tourTravelMenu,
        link_type: 'LIST',
        name: 'x_2329604_tour_tra_travel_request_cost',
        active: true,
        order: 300,
    },
})

export const travelRequestBookingsModule = Record({
    $id: Now.ID['travel-request-bookings-module'],
    table: 'sys_app_module',
    data: {
        title: 'Bookings',
        application: tourTravelMenu,
        link_type: 'LIST',
        name: 'x_2329604_tour_tra_travel_request_booking',
        active: true,
        order: 400,
    },
})

export const travelRequestIntegrationModule = Record({
    $id: Now.ID['travel-request-integration-module'],
    table: 'sys_app_module',
    data: {
        title: 'Integration Activity',
        application: tourTravelMenu,
        link_type: 'LIST',
        name: 'x_2329604_tour_tra_travel_request_integration',
        active: true,
        order: 500,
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
