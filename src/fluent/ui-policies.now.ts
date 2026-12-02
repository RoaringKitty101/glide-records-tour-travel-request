import '@servicenow/sdk/global'
import { UiPolicy } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'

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
