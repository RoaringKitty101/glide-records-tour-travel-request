import '@servicenow/sdk/global'
import { TestSuite } from '@servicenow/sdk/core'
import {
    travelRequestIntegrationGuardAtfTest,
    travelRequestCatalogApprovalAtfTest,
    travelRequestRelatedDataAtfTest,
    travelRequestValidationAtfTest,
} from './atf-tests.now'

export const tourTravelV2AtfSuite = TestSuite({
    $id: Now.ID['tour-travel-v2-atf-suite'],
    name: 'Tour Travel Request - V2 Regression',
    description:
        'Synthetic ATF coverage for server validation, travelers, estimates versus actual costs, booking metadata, and the disabled integration guard.',
    active: true,
    tests: [
        travelRequestValidationAtfTest,
        travelRequestRelatedDataAtfTest,
        travelRequestIntegrationGuardAtfTest,
    ],
})

export const tourTravelV3CatalogApprovalAtfSuite = TestSuite({
    $id: Now.ID['tour-travel-v3-catalog-approval-atf-suite'],
    name: 'Tour Travel Request - V3 Catalog Approval',
    description: 'Synthetic ATF coverage for RITM creation, manager SCTASK approval, and approval decision synchronization.',
    active: true,
    tests: [travelRequestCatalogApprovalAtfTest],
})
