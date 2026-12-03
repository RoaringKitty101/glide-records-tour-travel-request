import '@servicenow/sdk/global'
import { Acl, Applicability, UxListMenuConfig, Workspace } from '@servicenow/sdk/core'
import { travelRequestTable } from './constants'
import {
    travelRequestAdministratorRole,
    travelRequestApproverRole,
    travelRequestApplicationAdministratorRole,
} from './roles.now'

const travelOperationsApplicability = Applicability({
    $id: Now.ID['tour-travel-operations-applicability'],
    name: 'Tour Travel Operations',
    description: 'Approvers and travel administrators can access operational lists.',
    roleNames:
        'admin,x_2329604_tour_tra.approver,x_2329604_tour_tra.travel_administrator,x_2329604_tour_tra.application_administrator',
})

const travelAdministratorApplicability = Applicability({
    $id: Now.ID['tour-travel-administrator-applicability'],
    name: 'Tour Travel Administrators',
    description: 'Travel administrators can access supporting operational data.',
    roleNames: 'admin,x_2329604_tour_tra.travel_administrator,x_2329604_tour_tra.application_administrator',
})

const tourTravelOperationsListConfig = UxListMenuConfig({
    $id: Now.ID['tour-travel-operations-list-config'],
    name: 'Tour Travel Operations Lists',
    description: 'Approval, request, and travel operations lists.',
    categories: [
        {
            $id: Now.ID['tour-travel-approvals-category'],
            title: 'Approvals',
            order: 10,
            lists: [
                {
                    $id: Now.ID['tour-travel-pending-requests-list'],
                    title: 'Pending Travel Requests',
                    order: 10,
                    table: travelRequestTable,
                    condition: 'state=pending_approval',
                    columns: 'number,title,requester,approver,destination_city,departure_date,return_date,state',
                    applicabilities: [
                        {
                            $id: Now.ID['tour-travel-pending-requests-access'],
                            applicability: travelOperationsApplicability,
                        },
                    ],
                },
                {
                    $id: Now.ID['tour-travel-approval-tasks-list'],
                    title: 'Manager Approval Tasks',
                    order: 20,
                    table: 'sc_task',
                    condition: 'short_descriptionLIKEApprove travel request',
                    columns: 'number,short_description,assigned_to,state,request_item',
                    applicabilities: [
                        {
                            $id: Now.ID['tour-travel-approval-tasks-access'],
                            applicability: travelOperationsApplicability,
                        },
                    ],
                },
            ],
        },
        {
            $id: Now.ID['tour-travel-requests-category'],
            title: 'Travel Requests',
            order: 20,
            lists: [
                {
                    $id: Now.ID['tour-travel-all-requests-list'],
                    title: 'All Travel Requests',
                    order: 10,
                    table: travelRequestTable,
                    columns: 'number,title,requester,approver,destination_city,departure_date,return_date,state',
                    applicabilities: [
                        {
                            $id: Now.ID['tour-travel-all-requests-access'],
                            applicability: travelOperationsApplicability,
                        },
                    ],
                },
                {
                    $id: Now.ID['tour-travel-approved-trips-list'],
                    title: 'Approved Trips',
                    order: 20,
                    table: travelRequestTable,
                    condition: 'state=approved',
                    columns: 'number,title,requester,destination_city,departure_date,return_date,purpose',
                    applicabilities: [
                        {
                            $id: Now.ID['tour-travel-approved-trips-access'],
                            applicability: travelOperationsApplicability,
                        },
                    ],
                },
            ],
        },
        {
            $id: Now.ID['tour-travel-operations-category'],
            title: 'Operations',
            order: 30,
            lists: [
                {
                    $id: Now.ID['tour-travel-travelers-list'],
                    title: 'Travelers',
                    order: 10,
                    table: 'x_2329604_tour_tra_travel_request_traveler',
                    columns: 'request,traveler,traveler_name,traveler_role,active',
                    applicabilities: [
                        {
                            $id: Now.ID['tour-travel-travelers-access'],
                            applicability: travelAdministratorApplicability,
                        },
                    ],
                },
                {
                    $id: Now.ID['tour-travel-costs-list'],
                    title: 'Travel Costs',
                    order: 20,
                    table: 'x_2329604_tour_tra_travel_request_cost',
                    columns: 'request,cost_type,category,amount,currency,reference',
                    applicabilities: [
                        {
                            $id: Now.ID['tour-travel-costs-access'],
                            applicability: travelAdministratorApplicability,
                        },
                    ],
                },
                {
                    $id: Now.ID['tour-travel-bookings-list'],
                    title: 'Bookings',
                    order: 30,
                    table: 'x_2329604_tour_tra_travel_request_booking',
                    columns: 'request,booking_status,provider,booking_reference,itinerary_url',
                    applicabilities: [
                        {
                            $id: Now.ID['tour-travel-bookings-access'],
                            applicability: travelAdministratorApplicability,
                        },
                    ],
                },
                {
                    $id: Now.ID['tour-travel-integrations-list'],
                    title: 'Integration Activity',
                    order: 40,
                    table: 'x_2329604_tour_tra_travel_request_integration',
                    columns: 'request,provider,operation,status,external_reference,attempt_count,occurred_at',
                    applicabilities: [
                        {
                            $id: Now.ID['tour-travel-integrations-access'],
                            applicability: travelAdministratorApplicability,
                        },
                    ],
                },
            ],
        },
    ],
})

export const tourTravelOperationsWorkspace = Workspace({
    $id: Now.ID['tour-travel-operations-workspace'],
    title: 'Tour Travel Operations',
    path: 'tour-travel-operations',
    order: 100,
    active: true,
    tables: [
        travelRequestTable,
        'sc_task',
        'x_2329604_tour_tra_travel_request_traveler',
        'x_2329604_tour_tra_travel_request_cost',
        'x_2329604_tour_tra_travel_request_booking',
        'x_2329604_tour_tra_travel_request_integration',
    ],
    listConfig: tourTravelOperationsListConfig,
})

export const tourTravelOperationsWorkspaceRouteAcl = Acl({
    $id: Now.ID['tour-travel-operations-workspace-route-acl'],
    type: 'ux_route',
    name: 'tour-travel-operations.*',
    operation: 'read',
    decisionType: 'allow',
    roles: [
        'admin',
        travelRequestApproverRole,
        travelRequestAdministratorRole,
        travelRequestApplicationAdministratorRole,
    ],
    adminOverrides: true,
})
