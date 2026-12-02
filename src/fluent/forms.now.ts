import '@servicenow/sdk/global'
import { Form, default_view } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'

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
