import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

export const TravelRequestIntegrationAdapter = ScriptInclude({
    $id: Now.ID['travel-request-integration-adapter'],
    name: 'TravelRequestIntegrationAdapter',
    apiName: 'x_2329604_tour_tra.TravelRequestIntegrationAdapter',
    description: 'Submits approved travel-provider requests with idempotency and audit logging.',
    accessibleFrom: 'package_private',
    clientCallable: false,
    active: true,
    script: `
var TravelRequestIntegrationAdapter = Class.create();
TravelRequestIntegrationAdapter.prototype = {
    initialize: function () {},

    submit: function (request) {
        if (request.getValue('integration_enabled') != '1') {
            request.integration_status = 'not_configured';
            request.update();
            return false;
        }

        if (request.integration_provider.nil() || request.integration_endpoint.nil()) {
            request.integration_status = 'failed';
            request.update();
            this.log(request, 'failed', 'Approved provider and REST message name are required.', null);
            return false;
        }

        if (request.integration_idempotency_key.nil()) {
            request.integration_idempotency_key = gs.generateGUID();
        }

        var payload = {
            idempotency_key: request.integration_idempotency_key.toString(),
            request_reference: request.getUniqueValue(),
            title: request.title.toString(),
            purpose: request.purpose.toString(),
            destination: request.destination_city.toString(),
            departure_date: request.departure_date.toString(),
            return_date: request.return_date.toString(),
            estimated_total_cost: request.estimated_total_cost.toString()
        };

        var rest;
        try {
            rest = new sn_ws.RESTMessageV2(request.integration_endpoint.toString(), 'post');
            rest.setRequestHeader('Content-Type', 'application/json');
            rest.setRequestHeader('Idempotency-Key', request.integration_idempotency_key.toString());
            rest.setRequestBody(JSON.stringify(payload));
            var response = rest.execute();
            var httpStatus = response.getStatusCode();
            var responseBody = response.getBody();

            if (httpStatus >= 200 && httpStatus < 300) {
                request.integration_status = 'sent';
                request.integration_external_reference = this.extractReference(responseBody);
                request.update();
                this.log(request, 'sent', '', request.integration_external_reference);
                return true;
            }

            request.integration_status = 'retrying';
            request.update();
            this.log(request, 'failed', 'Provider returned HTTP ' + httpStatus + ': ' + responseBody, null);
            return false;
        } catch (error) {
            request.integration_status = 'retrying';
            request.update();
            this.log(request, 'failed', error.toString(), null);
            return false;
        }
    },

    extractReference: function (body) {
        try {
            var parsed = JSON.parse(body);
            return parsed.reference || parsed.id || parsed.booking_reference || '';
        } catch (error) {
            return '';
        }
    },

    log: function (request, status, errorText, externalReference) {
        var log = new GlideRecord('x_2329604_tour_tra_travel_request_integration');
        log.initialize();
        log.request = request.getUniqueValue();
        log.provider = request.integration_provider;
        log.operation = 'create_request';
        log.status = status;
        log.external_reference = externalReference || '';
        log.idempotency_key = request.integration_idempotency_key;
        log.attempt_count = 1;
        log.last_error = errorText;
        log.payload_summary = 'Travel request ' + request.getUniqueValue() + ' integration payload';
        log.occurred_at = gs.nowDateTime();
        log.insert();
    },

    type: 'TravelRequestIntegrationAdapter'
};
`,
})
