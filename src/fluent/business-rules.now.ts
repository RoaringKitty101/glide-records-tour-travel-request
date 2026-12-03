import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'

export const travelRequestServerValidation = BusinessRule({
    $id: Now.ID['travel-request-server-validation'],
    table: travelRequestTable,
    name: 'V2 validate travel request',
    active: true,
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    script: `
var isAdmin = gs.hasRole('admin') || gs.hasRole('x_2329604_tour_tra.application_administrator') || gs.hasRole('x_2329604_tour_tra.travel_administrator');
var oldState = previous ? previous.state : '';
var newState = current.state;
var userGr = new GlideRecord('sys_user');
userGr.addQuery('user_name', gs.getUserName());
userGr.query();
var currentUserSysId = userGr.next() ? userGr.getUniqueValue() : '';

if (current.isNewRecord()) {
    if (current.requester.nil()) {
        current.requester = currentUserSysId;
    }
}

if (!isAdmin && current.requester && current.requester.toString() != currentUserSysId) {
    gs.addErrorMessage('You can only modify your own travel requests.');
    current.setAbortAction(true);
}

if (current.return_date && current.departure_date) {
    if (current.return_date.before(current.departure_date)) {
        gs.addErrorMessage('Return Date must be on or after Departure Date.');
        current.setAbortAction(true);
    }
}

if (!current.estimated_total_cost.nil() && parseFloat(current.estimated_total_cost.toString()) < 0) {
    gs.addErrorMessage('Estimated Total Cost cannot be negative.');
    current.setAbortAction(true);
}

if (!current.mileage_estimate.nil() && parseInt(current.mileage_estimate.toString(), 10) < 0) {
    gs.addErrorMessage('Mileage Estimate cannot be negative.');
    current.setAbortAction(true);
}

if (newState != 'draft') {
    if (current.transportation == 'flight' && current.flight_class.nil()) {
        gs.addErrorMessage('Flight Class is required for Flight transportation.');
        current.setAbortAction(true);
    }
    if (current.transportation == 'car_rental' && current.rental_car_size.nil()) {
        gs.addErrorMessage('Rental Car Size is required for Car Rental transportation.');
        current.setAbortAction(true);
    }
    if (current.transportation == 'personal_vehicle' && current.mileage_estimate.nil()) {
        gs.addErrorMessage('Mileage Estimate is required for Personal Vehicle transportation.');
        current.setAbortAction(true);
    }
}

if (!isAdmin && oldState != newState && oldState == 'draft' && newState != 'submitted') {
    gs.addErrorMessage('Use the Submit action to submit a draft.');
    current.setAbortAction(true);
}

if (newState == 'submitted' && (oldState == 'draft' || oldState == 'returned_for_changes')) {
    var requesterGr = new GlideRecord('sys_user');
    if (requesterGr.get(current.requester)) {
        if (requesterGr.manager.nil()) {
            gs.addErrorMessage('Submission requires a configured direct manager.');
            current.setAbortAction(true);
        } else {
            current.approver = requesterGr.manager;
            current.manager_snapshot = requesterGr.manager;
            if (!requesterGr.department.nil()) {
                current.department = requesterGr.department;
            }
            if (!requesterGr.cost_center.nil()) {
                current.cost_center = requesterGr.cost_center;
            }
            current.submitted_at = gs.nowDateTime();
            current.state = 'pending_approval';
            recordTransition(oldState, 'submitted', 'submitted');
            recordTransition('submitted', 'pending_approval', 'submitted');
            sendNotification(
                current.requester,
                'Travel request submitted: ' + current.title,
                'Your travel request was submitted for approval.'
            );
            sendNotification(
                current.approver,
                'Travel request pending approval: ' + current.title,
                'A travel request is pending your approval.'
            );
        }
    }
}

if (oldState == 'pending_approval') {
    var isAssignedApprover = current.approver && current.approver.toString() == currentUserSysId;
    var isCatalogApprovalDecision = false;
    if (!current.request_item.nil() && !current.approval_task.nil() && (newState == 'approved' || newState == 'rejected')) {
        var approvalTask = new GlideRecord('sc_task');
        if (approvalTask.get(current.approval_task) &&
            approvalTask.request_item.toString() == current.request_item.toString() &&
            approvalTask.assigned_to.toString() == current.approver.toString() &&
            approvalTask.approval.toString() == newState) {
            isCatalogApprovalDecision = true;
        }
    }
    if (!isAdmin && !isAssignedApprover && !isCatalogApprovalDecision) {
        gs.addErrorMessage('Only the assigned approver or an authorized administrator can decide this request.');
        current.setAbortAction(true);
    }
    if (!isAdmin && !current.request_item.nil() && !isCatalogApprovalDecision &&
        (newState == 'approved' || newState == 'rejected' || newState == 'returned_for_changes')) {
        gs.addErrorMessage('Use the linked Service Catalog approval task to decide this request.');
        current.setAbortAction(true);
    }
    if (newState == 'approved') {
        recordTransition(oldState, newState, 'approved');
        sendNotification(current.requester, 'Travel request approved: ' + current.title, 'Your travel request was approved.');
    } else if (newState == 'rejected') {
        recordTransition(oldState, newState, 'rejected');
        sendNotification(current.requester, 'Travel request rejected: ' + current.title, 'Your travel request was rejected.');
    } else if (newState == 'returned_for_changes') {
        recordTransition(oldState, newState, 'returned');
        sendNotification(current.requester, 'Travel request returned: ' + current.title, 'Your travel request was returned for changes.');
    }
}

if (oldState == 'returned_for_changes' && newState == 'submitted') {
    recordTransition(oldState, 'submitted', 'resubmitted');
}

if (newState == 'cancelled' && oldState != 'cancelled') {
    if (!isAdmin && current.requester.toString() != currentUserSysId) {
        gs.addErrorMessage('Only the requester or an authorized administrator can cancel this request.');
        current.setAbortAction(true);
    } else {
        recordTransition(oldState, 'cancelled', 'cancelled');
    }
}

function sendNotification(recipientReference, subject, body) {
    var recipient = new GlideRecord('sys_user');
    if (!recipientReference || recipientReference.nil() || !recipient.get(recipientReference)) {
        return;
    }
    if (recipient.email.nil()) {
        return;
    }
    var mail = new GlideEmailOutbound();
    mail.setSubject(subject);
    var recordLink = '/nav_to.do?uri=x_2329604_tour_tra_travel_request.do?sys_id=' + current.getUniqueValue();
    mail.setBody(body + '<br/>Request reference: ' + current.getUniqueValue() + '<br/><a href="' + recordLink + '">Open travel request</a>');
    mail.addAddress('to', recipient.email.toString(), recipient.name.toString());
    mail.save();
}

function recordTransition(fromState, toState, decision) {
    var transition = new GlideRecord('x_2329604_tour_tra_travel_request_transition');
    transition.initialize();
    transition.request = current.getUniqueValue();
    transition.from_state = fromState;
    transition.to_state = toState;
    transition.actor = currentUserSysId;
    transition.decision = decision;
    transition.comments = current.decision_comments;
    transition.occurred_at = gs.nowDateTime();
    transition.insert();
}
`,
})

export const travelRequestCostValidation = BusinessRule({
    $id: Now.ID['travel-request-cost-validation'],
    table: 'x_2329604_tour_tra_travel_request_cost',
    name: 'V2 validate travel request costs',
    active: true,
    when: 'after',
    action: ['insert', 'update', 'delete'],
    order: 100,
    script: `
if (current.amount && parseFloat(current.amount.toString()) < 0) {
    gs.addErrorMessage('Cost Amount cannot be negative.');
    current.setAbortAction(true);
}

var requestSysId = current.request.toString();
if (requestSysId) {
    var estimateTotal = 0;
    var cost = new GlideRecord('x_2329604_tour_tra_travel_request_cost');
    cost.addQuery('request', requestSysId);
    cost.addQuery('cost_type', 'estimated');
    cost.query();
    while (cost.next()) {
        if (!cost.amount.nil()) {
            estimateTotal += parseFloat(cost.amount.toString()) || 0;
        }
    }

    var request = new GlideRecord('x_2329604_tour_tra_travel_request');
    if (request.get(requestSysId)) {
        request.estimated_total_cost = estimateTotal;
        request.update();
    }
}
`,
})

export const travelRequestTravelerValidation = BusinessRule({
    $id: Now.ID['travel-request-traveler-validation'],
    table: 'x_2329604_tour_tra_travel_request_traveler',
    name: 'V2 validate travel request travelers',
    active: true,
    when: 'before',
    action: ['insert', 'update'],
    order: 100,
    script: `
if (current.traveler.nil()) {
    gs.addErrorMessage('Traveler is required.');
    current.setAbortAction(true);
}

var request = new GlideRecord('x_2329604_tour_tra_travel_request');
if (!current.request.nil() && request.get(current.request)) {
    var isAuthorized = gs.hasRole('admin')
        || gs.hasRole('x_2329604_tour_tra.application_administrator')
        || gs.hasRole('x_2329604_tour_tra.travel_administrator')
        || request.requester.toString() == gs.getUserID();
    if (!isAuthorized) {
        gs.addErrorMessage('Only authorized travel staff or the requester can maintain travelers.');
        current.setAbortAction(true);
    }
}

var traveler = new GlideRecord('sys_user');
if (traveler.get(current.traveler)) {
    current.traveler_name = traveler.name;
}
`,
})
