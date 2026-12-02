import '@servicenow/sdk/global'
import { List } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'

export const pendingApprovalsList = List({
    table: travelRequestTable,
    view: 'pending_approvals',
    columns: ['number', 'title', 'requester', 'approver', 'destination_city', 'departure_date', 'return_date', 'estimated_total_cost', 'state'],
})

export const travelSpendList = List({
    table: 'x_2329604_tour_tra_travel_request_cost',
    view: 'travel_spend',
    columns: ['request', 'cost_type', 'category', 'amount', 'currency', 'reference'],
})

export const upcomingTripsList = List({
    table: travelRequestTable,
    view: 'upcoming_trips',
    columns: ['number', 'title', 'requester', 'destination_city', 'departure_date', 'return_date', 'purpose', 'state'],
})

export const travelerList = List({
    table: 'x_2329604_tour_tra_travel_request_traveler',
    view: 'travelers',
    columns: ['request', 'traveler', 'traveler_name', 'traveler_role', 'active'],
})

export const bookingList = List({
    table: 'x_2329604_tour_tra_travel_request_booking',
    view: 'bookings',
    columns: ['request', 'booking_status', 'provider', 'booking_reference', 'itinerary_url'],
})
