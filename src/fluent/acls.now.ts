import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'

export const travelRequestReadAcl = Acl({
    $id: Now.ID['travel-request-read'],
    type: 'record',
    table: travelRequestTable,
    operation: 'read',
    decisionType: 'allow',
    adminOverrides: true,
    script: `
answer = gs.hasRole('admin')
    || gs.hasRole('x_2329604_tour_tra.application_administrator')
    || gs.hasRole('x_2329604_tour_tra.travel_administrator')
    || current.requester.toString() == gs.getUserID()
    || (current.approver.toString() == gs.getUserID() && gs.hasRole('x_2329604_tour_tra.approver'));
`,
})

export const travelRequestCreateAcl = Acl({
    $id: Now.ID['travel-request-create'],
    type: 'record',
    table: travelRequestTable,
    operation: 'create',
    decisionType: 'allow',
    adminOverrides: true,
    script: `
answer = gs.getUserName() != 'guest' && gs.getUserName() != '' && (
    gs.hasRole('x_2329604_tour_tra.requester')
    || gs.hasRole('x_2329604_tour_tra.approver')
    || gs.hasRole('x_2329604_tour_tra.travel_administrator')
    || gs.hasRole('admin')
);
`,
})

export const travelRequestWriteOwnAcl = Acl({
    $id: Now.ID['travel-request-write-own'],
    type: 'record',
    table: travelRequestTable,
    operation: 'write',
    decisionType: 'allow',
    adminOverrides: true,
    script: `
var isAdmin = gs.hasRole('admin') || gs.hasRole('x_2329604_tour_tra.application_administrator');
var isRequester = current.requester.toString() == gs.getUserID()
    && (current.state == 'draft' || current.state == 'returned_for_changes');
var isApprover = current.approver.toString() == gs.getUserID()
    && current.state == 'pending_approval'
    && gs.hasRole('x_2329604_tour_tra.approver');
answer = isAdmin || isRequester || isApprover;
`,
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

export const travelerReadAcl = Acl({
    $id: Now.ID['travel-request-traveler-read'],
    type: 'record',
    table: 'x_2329604_tour_tra_travel_request_traveler',
    operation: 'read',
    decisionType: 'allow',
    adminOverrides: true,
    script: `
answer = gs.hasRole('admin')
    || gs.hasRole('x_2329604_tour_tra.application_administrator')
    || gs.hasRole('x_2329604_tour_tra.travel_administrator')
    || current.request.requester.toString() == gs.getUserID()
    || current.request.approver.toString() == gs.getUserID();
`,
})

export const costReadAcl = Acl({
    $id: Now.ID['travel-request-cost-read'],
    type: 'record',
    table: 'x_2329604_tour_tra_travel_request_cost',
    operation: 'read',
    decisionType: 'allow',
    adminOverrides: true,
    script: `
answer = gs.hasRole('admin')
    || gs.hasRole('x_2329604_tour_tra.application_administrator')
    || gs.hasRole('x_2329604_tour_tra.travel_administrator')
    || current.request.requester.toString() == gs.getUserID()
    || current.request.approver.toString() == gs.getUserID();
`,
})

export const bookingReadAcl = Acl({
    $id: Now.ID['travel-request-booking-read'],
    type: 'record',
    table: 'x_2329604_tour_tra_travel_request_booking',
    operation: 'read',
    decisionType: 'allow',
    adminOverrides: true,
    script: `
answer = gs.hasRole('admin')
    || gs.hasRole('x_2329604_tour_tra.application_administrator')
    || gs.hasRole('x_2329604_tour_tra.travel_administrator')
    || current.request.requester.toString() == gs.getUserID()
    || current.request.approver.toString() == gs.getUserID();
`,
})

export const integrationReadAcl = Acl({
    $id: Now.ID['travel-request-integration-read'],
    type: 'record',
    table: 'x_2329604_tour_tra_travel_request_integration',
    operation: 'read',
    decisionType: 'allow',
    adminOverrides: true,
    script: `
answer = gs.hasRole('admin')
    || gs.hasRole('x_2329604_tour_tra.application_administrator')
    || gs.hasRole('x_2329604_tour_tra.travel_administrator');
`,
})
