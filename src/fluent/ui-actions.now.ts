import '@servicenow/sdk/global'
import { UiAction } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'
import { travelRequestAdministratorRole, travelRequestApproverRole, travelRequestRequesterRole } from './roles.now'

export const submitTravelRequestAction = UiAction({
    $id: Now.ID['travel-request-submit-action'],
    table: travelRequestTable,
    name: 'Submit',
    actionName: 'submit_travel_request',
    active: true,
    form: { showButton: true, style: 'primary' },
    showInsert: false,
    showUpdate: true,
    condition: "current.state == 'draft' || current.state == 'returned_for_changes'",
    roles: [travelRequestRequesterRole, 'admin'],
    script: `current.state = 'submitted';`,
})

export const approveTravelRequestAction = UiAction({
    $id: Now.ID['travel-request-approve-action'],
    table: travelRequestTable,
    name: 'Approve',
    actionName: 'approve_travel_request',
    active: true,
    form: { showButton: true, style: 'primary' },
    showUpdate: true,
    condition: "current.state == 'pending_approval' && current.request_item.nil()",
    roles: [travelRequestApproverRole, 'admin'],
    script: `current.state = 'approved';`,
})

export const rejectTravelRequestAction = UiAction({
    $id: Now.ID['travel-request-reject-action'],
    table: travelRequestTable,
    name: 'Reject',
    actionName: 'reject_travel_request',
    active: true,
    form: { showButton: true, style: 'destructive' },
    showUpdate: true,
    condition: "current.state == 'pending_approval' && current.request_item.nil()",
    roles: [travelRequestApproverRole, 'admin'],
    script: `current.state = 'rejected';`,
})

export const returnTravelRequestAction = UiAction({
    $id: Now.ID['travel-request-return-action'],
    table: travelRequestTable,
    name: 'Return for Changes',
    actionName: 'return_travel_request',
    active: true,
    form: { showButton: true },
    showUpdate: true,
    condition: "current.state == 'pending_approval' && current.request_item.nil()",
    roles: [travelRequestApproverRole, 'admin'],
    script: `current.state = 'returned_for_changes';`,
})

export const cancelTravelRequestAction = UiAction({
    $id: Now.ID['travel-request-cancel-action'],
    table: travelRequestTable,
    name: 'Cancel',
    actionName: 'cancel_travel_request',
    active: true,
    form: { showButton: true, style: 'destructive' },
    showUpdate: true,
    condition: "current.state != 'cancelled' && current.state != 'rejected' && current.state != 'approved'",
    roles: [travelRequestRequesterRole, 'admin'],
    script: `current.state = 'cancelled';`,
})

export const sendTravelRequestToProviderAction = UiAction({
    $id: Now.ID['travel-request-provider-action'],
    table: travelRequestTable,
    name: 'Send to Provider',
    actionName: 'send_travel_request_to_provider',
    active: true,
    form: { showButton: true },
    showUpdate: true,
    condition: "current.integration_enabled == true && current.state == 'approved'",
    roles: [travelRequestAdministratorRole, 'admin'],
    script: `
var adapter = new x_2329604_tour_tra.TravelRequestIntegrationAdapter();
adapter.submit(current);
action.setRedirectURL(current);
`,
})
