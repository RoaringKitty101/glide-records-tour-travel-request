import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

export const travelRequestRequesterRole = Role({
    name: 'x_2329604_tour_tra.requester',
    suffix: 'requester',
    description: 'Can create and manage their own tour travel requests.',
    grantable: true,
})

export const travelRequestApproverRole = Role({
    name: 'x_2329604_tour_tra.approver',
    suffix: 'approver',
    description: 'Can approve, reject, or return assigned tour travel requests.',
    grantable: true,
})

export const travelRequestAdministratorRole = Role({
    name: 'x_2329604_tour_tra.travel_administrator',
    suffix: 'travel_administrator',
    description: 'Can administer tour travel requests and view operational records.',
    grantable: true,
})

export const travelRequestApplicationAdministratorRole = Role({
    name: 'x_2329604_tour_tra.application_administrator',
    suffix: 'application_administrator',
    scopedAdmin: true,
    description: 'Application-level administrator for the Tour Travel Request app.',
    grantable: true,
})
