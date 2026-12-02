import '@servicenow/sdk/global'
import { Test } from '@servicenow/sdk/core'

export const travelRequestValidationAtfTest = Test(
    {
        $id: Now.ID['travel-request-atf-validation'],
        name: 'Tour Travel V2 - Server Validation',
        description: 'Verifies server-side date, cost, and mileage validation using synthetic records.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.runServerSideScript({
            $id: Now.ID['travel-request-atf-validation-step'],
            jasmineVersion: '3.1',
            script: `
describe('Tour Travel Request server validation', function () {
    function insertSyntheticRequest(title, departure, returnDate, cost, mileage) {
        var request = new GlideRecord('x_2329604_tour_tra_travel_request');
        request.initialize();
        request.setValue('title', title);
        request.setValue('purpose', 'tour_leg');
        request.setValue('departure_date', departure);
        request.setValue('return_date', returnDate);
        request.setValue('business_justification', 'ATF synthetic validation record');
        request.setValue('requester', gs.getUserID());
        request.setValue('estimated_total_cost', cost);
        request.setValue('mileage_estimate', mileage);
        return request.insert();
    }

    function cleanupByTitlePrefix(prefix) {
        var request = new GlideRecord('x_2329604_tour_tra_travel_request');
        request.addQuery('title', 'STARTSWITH', prefix);
        request.query();
        while (request.next()) {
            request.deleteRecord();
        }
    }

    it('rejects invalid date order, negative cost, and negative mileage', function () {
        var prefix = 'ATF V2 validation ' + gs.generateGUID();
        try {
            expect(insertSyntheticRequest(prefix + ' date', '2030-06-02', '2030-06-01', '0', '0')).toBeFalsy();
            expect(insertSyntheticRequest(prefix + ' cost', '2030-06-01', '2030-06-02', '-1', '0')).toBeFalsy();
            expect(insertSyntheticRequest(prefix + ' mileage', '2030-06-01', '2030-06-02', '0', '-1')).toBeFalsy();
        } finally {
            cleanupByTitlePrefix(prefix);
        }
    });
});
`,
        })
    }
)

export const travelRequestRelatedDataAtfTest = Test(
    {
        $id: Now.ID['travel-request-atf-related-data'],
        name: 'Tour Travel V2 - Travelers Costs and Booking',
        description: 'Verifies linked traveler, estimate/actual cost, and booking records with scoped cleanup.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.runServerSideScript({
            $id: Now.ID['travel-request-atf-related-data-step'],
            jasmineVersion: '3.1',
            script: `
describe('Tour Travel Request related data', function () {
    function deleteChildren(table, requestId) {
        var child = new GlideRecord(table);
        child.addQuery('request', requestId);
        child.query();
        while (child.next()) {
            child.deleteRecord();
        }
    }

    function createRequest(title) {
        var request = new GlideRecord('x_2329604_tour_tra_travel_request');
        request.initialize();
        request.setValue('title', title);
        request.setValue('purpose', 'tour_leg');
        request.setValue('departure_date', '2030-07-01');
        request.setValue('return_date', '2030-07-03');
        request.setValue('business_justification', 'ATF synthetic related-data record');
        request.setValue('requester', gs.getUserID());
        request.setValue('state', 'draft');
        return request.insert();
    }

    it('supports multiple travelers, separate cost types, and booking metadata', function () {
        var requestId = '';
        try {
            requestId = createRequest('ATF V2 related ' + gs.generateGUID());
            expect(requestId).toBeTruthy();

            var userIds = [gs.getUserID()];
            var users = new GlideRecord('sys_user');
            users.addQuery('active', true);
            users.addQuery('sys_id', '!=', gs.getUserID());
            users.orderBy('sys_id');
            users.setLimit(1);
            users.query();
            while (users.next()) {
                userIds.push(users.getUniqueValue());
            }
            expect(userIds.length).toBe(2);

            for (var i = 0; i < userIds.length; i++) {
                var traveler = new GlideRecord('x_2329604_tour_tra_travel_request_traveler');
                traveler.initialize();
                traveler.setValue('request', requestId);
                traveler.setValue('traveler', userIds[i]);
                traveler.setValue('traveler_role', i === 0 ? 'primary' : 'crew');
                expect(traveler.insert()).toBeTruthy();
            }

            var estimatedCost = new GlideRecord('x_2329604_tour_tra_travel_request_cost');
            estimatedCost.initialize();
            estimatedCost.setValue('request', requestId);
            estimatedCost.setValue('cost_type', 'estimated');
            estimatedCost.setValue('category', 'airfare');
            estimatedCost.setValue('amount', '125.50');
            estimatedCost.setValue('currency', 'USD');
            expect(estimatedCost.insert()).toBeTruthy();

            var actualCost = new GlideRecord('x_2329604_tour_tra_travel_request_cost');
            actualCost.initialize();
            actualCost.setValue('request', requestId);
            actualCost.setValue('cost_type', 'actual');
            actualCost.setValue('category', 'airfare');
            actualCost.setValue('amount', '120.00');
            actualCost.setValue('currency', 'USD');
            actualCost.setValue('reference', 'ATF-SYNTHETIC-RECEIPT');
            expect(actualCost.insert()).toBeTruthy();

            var booking = new GlideRecord('x_2329604_tour_tra_travel_request_booking');
            booking.initialize();
            booking.setValue('request', requestId);
            booking.setValue('booking_status', 'booked');
            booking.setValue('provider', 'ATF Synthetic Provider');
            booking.setValue('booking_reference', 'ATF-SYNTHETIC-BOOKING');
            booking.setValue('itinerary_url', 'https://example.invalid/atf-itinerary');
            expect(booking.insert()).toBeTruthy();

            var parent = new GlideRecord('x_2329604_tour_tra_travel_request');
            expect(parent.get(requestId)).toBe(true);
            expect(parseFloat(parent.getValue('estimated_total_cost'))).toBeCloseTo(125.5, 2);

            var costCheck = new GlideRecord('x_2329604_tour_tra_travel_request_cost');
            costCheck.addQuery('request', requestId);
            costCheck.addQuery('cost_type', 'actual');
            costCheck.query();
            expect(costCheck.getRowCount()).toBe(1);
        } finally {
            if (requestId) {
                deleteChildren('x_2329604_tour_tra_travel_request_traveler', requestId);
                deleteChildren('x_2329604_tour_tra_travel_request_cost', requestId);
                deleteChildren('x_2329604_tour_tra_travel_request_booking', requestId);
                var cleanup = new GlideRecord('x_2329604_tour_tra_travel_request');
                if (cleanup.get(requestId)) {
                    cleanup.deleteRecord();
                }
            }
        }
    });
});
`,
        })
    }
)

export const travelRequestIntegrationGuardAtfTest = Test(
    {
        $id: Now.ID['travel-request-atf-integration-guard'],
        name: 'Tour Travel V2 - Integration Guard',
        description: 'Confirms provider submission is disabled by default and does not call an external service.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.runServerSideScript({
            $id: Now.ID['travel-request-atf-integration-guard-step'],
            jasmineVersion: '3.1',
            script: `
describe('Tour Travel Request integration guard', function () {
    it('does not send disabled requests to an external provider', function () {
        var request = new GlideRecord('x_2329604_tour_tra_travel_request');
        request.initialize();
        request.setValue('title', 'ATF V2 integration ' + gs.generateGUID());
        request.setValue('purpose', 'tour_leg');
        request.setValue('departure_date', '2030-08-01');
        request.setValue('return_date', '2030-08-02');
        request.setValue('business_justification', 'ATF synthetic integration guard');
        request.setValue('requester', gs.getUserID());
        request.setValue('state', 'draft');
        request.setValue('integration_enabled', false);
        var requestId = request.insert();

        try {
            expect(requestId).toBeTruthy();
            var adapter = new x_2329604_tour_tra.TravelRequestIntegrationAdapter();
            expect(adapter.submit(request)).toBe(false);
            expect(request.getValue('integration_status')).toBe('not_configured');

            var logs = new GlideRecord('x_2329604_tour_tra_travel_request_integration');
            logs.addQuery('request', requestId);
            logs.query();
            expect(logs.getRowCount()).toBe(0);
        } finally {
            if (requestId) {
                var cleanup = new GlideRecord('x_2329604_tour_tra_travel_request');
                if (cleanup.get(requestId)) {
                    cleanup.deleteRecord();
                }
            }
        }
    });
});
`,
        })
    }
)
