import '@servicenow/sdk/global'
import { CatalogItem, ReferenceVariable } from '@servicenow/sdk/core'
import { action, Flow, trigger, wfa } from '@servicenow/sdk/automation'
import { travelRequestTable } from './constants'

export const tourTravelRequestCatalogItem = CatalogItem({
    $id: Now.ID['v3-tour-travel-request-catalog-item'],
    name: 'Tour Travel Request',
    shortDescription: 'Approval and fulfillment record for a submitted Travel Request.',
    description: 'This internal catalog item is ordered by the Travel Request submission flow. A manager approval SCTASK is created for each submitted request.',
    active: true,
    noSearch: true,
    flow: Now.ref('sys_hub_flow', 'v3-travel-request-catalog-approval-flow'),
    variables: {
        travel_request_id: ReferenceVariable({
            question: 'Travel Request',
            referenceTable: travelRequestTable,
            hidden: true,
        }),
    },
})

export const travelRequestApprovalFlow = Flow(
    {
        $id: Now.ID['v3-travel-request-catalog-approval-flow'],
        name: 'Tour Travel Request - Manager Approval',
        internalName: 'x_2329604_tour_tra.manager_approval',
        description: 'Creates a manager-assigned SCTASK and synchronizes its native approval decision to the Travel Request.',
        runAs: 'system',
        flowPriority: 'MEDIUM',
    },
    wfa.trigger(
        trigger.application.serviceCatalog,
        { $id: Now.ID['v3-travel-request-catalog-approval-trigger'] },
        {}
    ),
    (params) => {
        const catalogVariables = wfa.action(
            action.core.getCatalogVariables,
            { $id: Now.ID['v3-get-travel-request-catalog-variables'] },
            {
                requested_item: `${wfa.dataPill(params.trigger.request_item, 'reference')}`,
                template_catalog_item: `${tourTravelRequestCatalogItem}`,
                catalog_variables: [tourTravelRequestCatalogItem.variables.travel_request_id],
            }
        )

        const findTravelRequest = wfa.action(
            action.core.lookUpRecord,
            { $id: Now.ID['v3-find-travel-request-for-ritm'] },
            {
                table: 'x_2329604_tour_tra_travel_request',
                conditions: `sys_id=${wfa.dataPill(catalogVariables.travel_request_id, 'string')}`,
                if_multiple_records_are_found_action: 'error',
            }
        )

        const createApprovalTask = wfa.action(
            action.core.createRecord,
            { $id: Now.ID['v3-create-travel-request-approval-task'] },
            {
                table_name: 'sc_task',
                values: TemplateValue({
                    request_item: `${wfa.dataPill(params.trigger.request_item, 'reference')}`,
                    assigned_to: `${wfa.dataPill(findTravelRequest.Record.approver, 'reference')}`,
                    short_description: `Approve travel request ${wfa.dataPill(findTravelRequest.Record.title, 'string')}`,
                    description: `Review the linked Travel Request: ${wfa.dataPill(findTravelRequest.Record.title, 'string')}`,
                }),
            }
        )

        wfa.action(
            action.core.updateRecord,
            { $id: Now.ID['v3-link-travel-request-approval-task'] },
            {
                table_name: travelRequestTable,
                record: `${wfa.dataPill(findTravelRequest.Record, 'reference')}`,
                values: TemplateValue({
                    approval_task: `${wfa.dataPill(createApprovalTask.record, 'reference')}`,
                }),
            }
        )

        const approval = wfa.action(
            action.core.askForApproval,
            { $id: Now.ID['v3-ask-manager-to-approve-travel-request'] },
            {
                table: 'sc_task',
                record: `${wfa.dataPill(createApprovalTask.record, 'reference')}`,
                approval_field: 'approval',
                approval_reason: `Travel request ${wfa.dataPill(findTravelRequest.Record.title, 'string')}`,
                approval_conditions: wfa.approvalRules({
                    conditionType: 'OR',
                    ruleSets: [
                        {
                            action: 'ApprovesRejects',
                            conditionType: 'AND',
                            rules: [[
                                {
                                    ruleType: 'Any',
                                    users: [`${wfa.dataPill(findTravelRequest.Record.approver, 'string')}`],
                                    groups: [],
                                    manual: false,
                                },
                            ]],
                        },
                    ],
                }),
            }
        )

        wfa.action(
            action.core.updateRecord,
            { $id: Now.ID['v3-sync-travel-request-decision'] },
            {
                table_name: travelRequestTable,
                record: `${wfa.dataPill(findTravelRequest.Record, 'reference')}`,
                values: TemplateValue({
                    state: `${wfa.dataPill(approval.approval_state, 'string')}`,
                }),
            }
        )
    }
)



export const submitTravelRequestToCatalogFlow = Flow(
    {
        $id: Now.ID['v3-submit-travel-request-to-catalog-flow'],
        name: 'Tour Travel Request - Create Catalog Request',
        internalName: 'x_2329604_tour_tra.submit_to_catalog',
        description: 'Creates one linked RITM when a Travel Request first enters Pending Approval.',
        runAs: 'system',
        flowPriority: 'MEDIUM',
    },
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['v3-submit-travel-request-to-catalog-trigger'] },
        {
            table: 'x_2329604_tour_tra_travel_request',
            condition: 'state=pending_approval^request_itemISEMPTY',
            trigger_strategy: 'once',
        }
    ),
    (params) => {
        const findTravelRequest = wfa.action(
            action.core.lookUpRecord,
            { $id: Now.ID['v3-find-travel-request-before-order'] },
            {
                table: 'x_2329604_tour_tra_travel_request',
                conditions: `sys_id=${wfa.dataPill(params.trigger.current, 'reference')}`,
                if_multiple_records_are_found_action: 'error',
            }
        )

        const request = wfa.action(
            action.core.submitCatalogItemRequest,
            { $id: Now.ID['v3-create-travel-request-ritm'] },
            {
                catalog_item: Now.ID['v3-tour-travel-request-catalog-item'],
                catalog_item_inputs: `{"variables":{"travel_request_id":"${wfa.dataPill(findTravelRequest.Record, 'reference')}"}}`,
                sysparm_requested_for: `${wfa.dataPill(findTravelRequest.Record.requester, 'reference')}`,
                special_instructions: `Travel Request: ${wfa.dataPill(findTravelRequest.Record.title, 'string')}`,
                sysparm_quantity: 1,
                wait_for_completion: false,
            }
        )

        wfa.action(
            action.core.updateRecord,
            { $id: Now.ID['v3-link-travel-request-ritm'] },
            {
                table_name: travelRequestTable,
                record: `${wfa.dataPill(params.trigger.current, 'reference')}`,
                values: TemplateValue({
                    request_item: `${wfa.dataPill(request.requested_item, 'reference')}`,
                }),
            }
        )
    }
)
