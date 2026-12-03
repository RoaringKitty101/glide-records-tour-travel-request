import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '4d44490310f348e49e1c3f10a642bec6'
                    }
                    'demo-major-outage-london-request': {
                        table: 'x_2329604_tour_tra_travel_request'
                        id: 'c1bc0afa4dea4933991a65f474c6151a'
                    }
                    'demo-querystring-berlin-request': {
                        table: 'x_2329604_tour_tra_travel_request'
                        id: '779ed180cde14a68b29e02648775be7d'
                    }
                    'demo-rollbacks-austin-request': {
                        table: 'x_2329604_tour_tra_travel_request'
                        id: 'aaab0d8b8f30424a80195fc3f27ffad0'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'f0be100551ad4e60b7f52f60be46a804'
                    }
                    'tour-travel-administrator-applicability': {
                        table: 'sys_ux_applicability'
                        id: 'eac8e860033c47568b479c63fd50ddd1'
                    }
                    'tour-travel-all-requests-access': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'ea581bc3083249ceafa5c844397220aa'
                    }
                    'tour-travel-all-requests-list': {
                        table: 'sys_ux_list'
                        id: '2b703e8257a4448380d16ac1e3cb4d3d'
                    }
                    'tour-travel-approval-tasks-access': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'b034847eee8940b5b5739f80d577bfb6'
                    }
                    'tour-travel-approval-tasks-list': {
                        table: 'sys_ux_list'
                        id: 'ec284bcbced34d51939ada9365809aac'
                    }
                    'tour-travel-approvals-category': {
                        table: 'sys_ux_list_category'
                        id: '234a8def7aac4b978f1a2f7170abbe3c'
                    }
                    'tour-travel-approved-trips-access': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '1f678b3ebeea4e6497d2d35ed6a906cf'
                    }
                    'tour-travel-approved-trips-list': {
                        table: 'sys_ux_list'
                        id: '2df1d78943994c96a6873c58ae273eac'
                    }
                    'tour-travel-bookings-access': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '49edba8321fa427ca0531870f6a035e4'
                    }
                    'tour-travel-bookings-list': {
                        table: 'sys_ux_list'
                        id: '15d141cc2ab742ba905a341fc4376515'
                    }
                    'tour-travel-costs-access': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '87d20b3dd27d4444ab7c80cf58dd74a6'
                    }
                    'tour-travel-costs-list': {
                        table: 'sys_ux_list'
                        id: '33d62774efbd41ed9b6ee0a4e58eefab'
                    }
                    'tour-travel-integrations-access': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'c3e46e8c22ec44e39f923783f11baa55'
                    }
                    'tour-travel-integrations-list': {
                        table: 'sys_ux_list'
                        id: '4790bac898f64a5aadb3c210f9030c4e'
                    }
                    'tour-travel-menu': {
                        table: 'sys_app_application'
                        id: 'f5e483e4ba99406ca1acd7ef9b65294f'
                    }
                    'tour-travel-operations-applicability': {
                        table: 'sys_ux_applicability'
                        id: 'f6ed9870894a41f98c933a8ee1e6a9cb'
                    }
                    'tour-travel-operations-category': {
                        table: 'sys_ux_list_category'
                        id: '159d24408e8240a185543ab4dd9fc996'
                    }
                    'tour-travel-operations-list-config': {
                        table: 'sys_ux_list_menu_config'
                        id: 'be53a81e13424f7197ba156b35481c0c'
                    }
                    'tour-travel-operations-workspace': {
                        table: 'sys_ux_page_registry'
                        id: 'd00377e9f230476cbbaf1c4764ac0cf7'
                    }
                    'tour-travel-operations-workspace_sys_ux_app_config_workspace': {
                        table: 'sys_ux_app_config'
                        id: '0ab344bf35674dd8aa45fad0afd4a11b'
                    }
                    'tour-travel-operations-workspace_sys_ux_app_route_home': {
                        table: 'sys_ux_app_route'
                        id: 'c4713f03356b40ffb984de2735c7b02d'
                    }
                    'tour-travel-operations-workspace_sys_ux_app_route_list': {
                        table: 'sys_ux_app_route'
                        id: '49b44bfadd7e45b69656f3174f2bc4bc'
                    }
                    'tour-travel-operations-workspace_sys_ux_app_route_record': {
                        table: 'sys_ux_app_route'
                        id: '75412bd4e55545ed9c74e9a1bfc4b041'
                    }
                    'tour-travel-operations-workspace_sys_ux_app_route_simple-list': {
                        table: 'sys_ux_app_route'
                        id: 'e802e014e4a34ddfb18197191dd81a93'
                    }
                    'tour-travel-operations-workspace_sys_ux_macroponent_record': {
                        table: 'sys_ux_macroponent'
                        id: '7478b9d935544ea09f5036135d8fb93a'
                    }
                    'tour-travel-operations-workspace_sys_ux_page_property_chrome_footer': {
                        table: 'sys_ux_page_property'
                        id: 'e59f87ab13f644c5abe04189c77131c5'
                    }
                    'tour-travel-operations-workspace_sys_ux_page_property_chrome_header': {
                        table: 'sys_ux_page_property'
                        id: 'fa57438704c540b88de8cf2d76a2cb1d'
                    }
                    'tour-travel-operations-workspace_sys_ux_page_property_chrome_tab': {
                        table: 'sys_ux_page_property'
                        id: '6173d76a7ae34f4ba78de3b61e112234'
                    }
                    'tour-travel-operations-workspace_sys_ux_page_property_chrome_toolbar': {
                        table: 'sys_ux_page_property'
                        id: '4ae086b565274bda98d3245269c2cfb9'
                    }
                    'tour-travel-operations-workspace_sys_ux_page_property_listConfigId': {
                        table: 'sys_ux_page_property'
                        id: '1eb146f8715644ab87f715b23466419d'
                    }
                    'tour-travel-operations-workspace_sys_ux_page_property_view': {
                        table: 'sys_ux_page_property'
                        id: '9d218af8fd6a4b18a4ef7b48a4bef816'
                    }
                    'tour-travel-operations-workspace_sys_ux_page_property_wbApplicabilityConfigId': {
                        table: 'sys_ux_page_property'
                        id: 'd4a9bea8cc76461da752d40b2c5a1921'
                    }
                    'tour-travel-operations-workspace_sys_ux_registry_m2m_category_unifiedNav': {
                        table: 'sys_ux_registry_m2m_category'
                        id: '5b569661a6b54db79d5c8ed35c83ef47'
                    }
                    'tour-travel-operations-workspace_sys_ux_screen_home': {
                        table: 'sys_ux_screen'
                        id: '298da330d6e945ed9369b58123c8650b'
                    }
                    'tour-travel-operations-workspace_sys_ux_screen_list': {
                        table: 'sys_ux_screen'
                        id: '3712a60815864d9a93c027108b5929cc'
                    }
                    'tour-travel-operations-workspace_sys_ux_screen_record': {
                        table: 'sys_ux_screen'
                        id: 'f00036ee498547daa1d0c5ced1740a36'
                    }
                    'tour-travel-operations-workspace_sys_ux_screen_simple-list': {
                        table: 'sys_ux_screen'
                        id: '2e24ea104564442082a2cc8899e92f9f'
                    }
                    'tour-travel-operations-workspace_sys_ux_screen_type_home': {
                        table: 'sys_ux_screen_type'
                        id: '8c87f406eca9443c9836cdcc35fbeb1f'
                    }
                    'tour-travel-operations-workspace_sys_ux_screen_type_list': {
                        table: 'sys_ux_screen_type'
                        id: '66903e6030624fbc9ccf15f9b2b8bb1f'
                    }
                    'tour-travel-operations-workspace_sys_ux_screen_type_record': {
                        table: 'sys_ux_screen_type'
                        id: 'b17a19a2a8e14003817552cf031585a5'
                    }
                    'tour-travel-operations-workspace_sys_ux_screen_type_simple-list': {
                        table: 'sys_ux_screen_type'
                        id: 'ac69c962ced04ce6bbaed54e91e6b359'
                    }
                    'tour-travel-operations-workspace-route-acl': {
                        table: 'sys_security_acl'
                        id: '655cf86d1e8f48eb9b4f01dc6831d978'
                    }
                    'tour-travel-pending-requests-access': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: 'b1617e41e73f4b4699b2acb01fa77c14'
                    }
                    'tour-travel-pending-requests-list': {
                        table: 'sys_ux_list'
                        id: '03739ac4c4f94b61afeb13ec2582f4ca'
                    }
                    'tour-travel-requests-category': {
                        table: 'sys_ux_list_category'
                        id: '581d4fdd4e7b47b6a8c5669b5ee2f395'
                    }
                    'tour-travel-travelers-access': {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '41b8cf2f92b1489eaaef8db23400f190'
                    }
                    'tour-travel-travelers-list': {
                        table: 'sys_ux_list'
                        id: 'f7426e38600643f993165eedef836de2'
                    }
                    'tour-travel-v2-atf-suite': {
                        table: 'sys_atf_test_suite'
                        id: '5d048d33f50547579aa77034cd7f5ef0'
                    }
                    'tour-travel-v3-catalog-approval-atf-suite': {
                        table: 'sys_atf_test_suite'
                        id: '9083d4dcf9bf475c93315193e82ed75c'
                    }
                    'travel-request-approve-action': {
                        table: 'sys_ui_action'
                        id: '174999b2fae345e6bea4163f8128540c'
                    }
                    'travel-request-atf-catalog-approval': {
                        table: 'sys_atf_test'
                        id: '55a4fd8c0a9c42d8ad1f1c9bec29dddc'
                    }
                    'travel-request-atf-catalog-approval-step': {
                        table: 'sys_atf_step'
                        id: '120da691aa694907b23969e49bc27d05'
                    }
                    'travel-request-atf-integration-guard': {
                        table: 'sys_atf_test'
                        id: 'fbc0559c2d95477f99be0bc034c3ca9b'
                    }
                    'travel-request-atf-integration-guard-step': {
                        table: 'sys_atf_step'
                        id: '3ccbc117c14349fdb1865b2846e64258'
                    }
                    'travel-request-atf-related-data': {
                        table: 'sys_atf_test'
                        id: '10d1094758044f3c9977ce3ca7fb6c15'
                    }
                    'travel-request-atf-related-data-step': {
                        table: 'sys_atf_step'
                        id: '3aa4f6beb07041baa8edb00ce5a5095d'
                    }
                    'travel-request-atf-validation': {
                        table: 'sys_atf_test'
                        id: 'c8191fe235e34037bebaa4bc89a17b3b'
                    }
                    'travel-request-atf-validation-step': {
                        table: 'sys_atf_step'
                        id: '08d7ff38fc104076bf2470bcd01fbd4d'
                    }
                    'travel-request-booking-read': {
                        table: 'sys_security_acl'
                        id: '6bc494d386474dbcb9c7b9894bfa5224'
                    }
                    'travel-request-bookings-module': {
                        table: 'sys_app_module'
                        id: 'c1f88ab4fe354b398a6cd281bd48bfde'
                    }
                    'travel-request-cancel-action': {
                        table: 'sys_ui_action'
                        id: '22bf3e65822641f68abb6eeff0d3f818'
                    }
                    'travel-request-cost-read': {
                        table: 'sys_security_acl'
                        id: '13c08629bd2f43f592a1871db8fec21d'
                    }
                    'travel-request-cost-validation': {
                        table: 'sys_script'
                        id: '77dab27c5e494b9a979c08fb68774dcf'
                    }
                    'travel-request-costs-module': {
                        table: 'sys_app_module'
                        id: '8db834206ee3410a95156df40a43f643'
                    }
                    'travel-request-create': {
                        table: 'sys_security_acl'
                        id: '7acdaf35cf4d4a9695e1f740fe926140'
                    }
                    'travel-request-delete-admin': {
                        table: 'sys_security_acl'
                        id: '96b00c4beb634a6d868cdeb65709b48f'
                    }
                    'travel-request-integration-adapter': {
                        table: 'sys_script_include'
                        id: 'e4c27d239e8d4c83bbaf1c18a39bf0d1'
                    }
                    'travel-request-integration-module': {
                        table: 'sys_app_module'
                        id: '0d65e8e399444ae6a76e0d51820d282f'
                    }
                    'travel-request-integration-read': {
                        table: 'sys_security_acl'
                        id: 'ed4a6b7ed7954bda82b36b920a5975ab'
                    }
                    'travel-request-provider-action': {
                        table: 'sys_ui_action'
                        id: 'a46e0b431c964d86ada34616e66086dc'
                    }
                    'travel-request-read': {
                        table: 'sys_security_acl'
                        id: 'b3c13f43fa5343c7bf3e74ae62b9cada'
                    }
                    'travel-request-reject-action': {
                        table: 'sys_ui_action'
                        id: 'ecf68ec74ac845d19a74ef852be6aa33'
                    }
                    'travel-request-return-action': {
                        table: 'sys_ui_action'
                        id: '6a6a3f1f09db495a845a5262c3a60180'
                    }
                    'travel-request-server-validation': {
                        table: 'sys_script'
                        id: '5ac313fd17f84cd588fe865469b874a2'
                    }
                    'travel-request-submit-action': {
                        table: 'sys_ui_action'
                        id: '90acc18322f9471c88ed2d9b03b3436a'
                    }
                    'travel-request-traveler-read': {
                        table: 'sys_security_acl'
                        id: 'b9b6578e7cac4c95ac636b9e402a225e'
                    }
                    'travel-request-traveler-validation': {
                        table: 'sys_script'
                        id: 'd0c5ed1abc12422db626593c3b809482'
                    }
                    'travel-request-travelers-module': {
                        table: 'sys_app_module'
                        id: 'e15d8258fc9b494fac661f57561cc0ac'
                    }
                    'travel-request-write-own': {
                        table: 'sys_security_acl'
                        id: 'd0b2fa279f864d089bb2ceda32ad043c'
                    }
                    'travel-requests-module': {
                        table: 'sys_app_module'
                        id: '7aa96af4a1ce4a83920d67c8b22f4b0c'
                    }
                    'v3-ask-manager-to-approve-travel-request': {
                        table: 'sys_hub_action_instance_v2'
                        id: '5f3e5d3edf744df6912cce1301a8b768'
                    }
                    'v3-create-travel-request-approval-task': {
                        table: 'sys_hub_action_instance_v2'
                        id: '8c35d3f9a30a4de28b26be51a8fd8ef9'
                    }
                    'v3-create-travel-request-ritm': {
                        table: 'sys_hub_action_instance_v2'
                        id: 'bccd6228c208444ba03004fb5441315b'
                    }
                    'v3-find-travel-request-before-order': {
                        table: 'sys_hub_action_instance_v2'
                        id: 'b4c826dcea3647a7b43a03e5c9f48249'
                    }
                    'v3-find-travel-request-for-ritm': {
                        table: 'sys_hub_action_instance_v2'
                        id: 'c6154a1e2d4a403db47ea35d4597ad32'
                    }
                    'v3-get-travel-request-catalog-variables': {
                        table: 'sys_hub_action_instance_v2'
                        id: 'a5abccfb79b545448da9f791d5ff624d'
                    }
                    'v3-link-travel-request-approval-task': {
                        table: 'sys_hub_action_instance_v2'
                        id: 'd984af82a76a4849b96d8826a39c2906'
                    }
                    'v3-link-travel-request-ritm': {
                        table: 'sys_hub_action_instance_v2'
                        id: 'ca6e7875981c4d7c90dd19a81b25a3b3'
                    }
                    'v3-submit-travel-request-to-catalog-flow': {
                        table: 'sys_hub_flow'
                        id: 'ccbcbc2bf63b44e6af979c8b6774c748'
                    }
                    'v3-submit-travel-request-to-catalog-trigger': {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '19c4f77c8abd4e87972bf14048a625bc'
                    }
                    'v3-sync-travel-request-decision': {
                        table: 'sys_hub_action_instance_v2'
                        id: '9b18ef43288b4a08932e7b8bda49be98'
                    }
                    'v3-tour-travel-request-catalog-item': {
                        table: 'sc_cat_item'
                        id: 'f822b93ed3754c8db40e90306da6c9ad'
                    }
                    'v3-travel-request-catalog-approval-flow': {
                        table: 'sys_hub_flow'
                        id: 'a3f7345ad63940ed8e20eb007e53cd67'
                    }
                    'v3-travel-request-catalog-approval-trigger': {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '436bc5be76884b0588c4e68a75617717'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_list_element'
                        id: '00b00578ee704550a7d68ae55ec2740a'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'return_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0174f76f4a3d464aa96e4a29c80d38bd'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_endpoint'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04cce85d291245bd95264d39229ea2b0'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'destination_city'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04e245cd0b7a48a29f84695ff0ac2454'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'payload_summary'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '07c32b83ec514c63b21930ee4e820704'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '08d2916ffb044a3a92b05da6b1ed48b1'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '098a211ced974c2799d811f259b9f67b'
                        key: {
                            id: '120da691aa694907b23969e49bc27d05'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0af02ca82d8a46d2986c204cb73ea63b'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'approver'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '0dd767d911224c8dbb5ed3305a43bb2e'
                        key: {
                            sys_ui_action: 'ecf68ec74ac845d19a74ef852be6aa33'
                            sys_user_role: {
                                id: 'fc475d43962e45b4984e07ccdb585e91'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0e453a4cee9a4cf585d238dc46f6a3ea'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'business_justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0f09a28e0fb14b608953b66eeb875937'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f203d47e64f4ea5a7924b1be79961b2'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_idempotency_key'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '11a904273c20437d852259d5e0aee0bb'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'requester'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '12cf32c754454109be7492923b78744a'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_provider'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '12e903a2c83c41e8b7460449420ba4ff'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_role'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '15298a15a1ba4402bee7648df489af8a'
                        key: {
                            sys_ui_section: {
                                id: '9d7b7234dff54dec862ce56c0810e195'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'mileage_estimate'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16008953b3f540df80f4e6d58db13f42'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'occurred_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '16e94a704a5a400ba1e40b8db79fa930'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '17df0b1b59984e4eaf7b6812cbb456dc'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '18d7ac9dedbe4b728403a699f101641b'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '19879581bb3644a4afa9f920ddeb5e63'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'itinerary_url'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1b1c3b221cba45329171e55aedb13919'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'attempt_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1b9312f037d84db1805201ba026c4465'
                        key: {
                            list_id: {
                                id: 'ba938ed0c97849539ad1f6585fc8a619'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '8d37871e51c6413ba9e49acbf77f05d1'
                                        key: {
                                            name: 'upcoming_trips'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'requester'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1bf183e2d53f44348d327502c31ea89c'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1d810c34fbc54774807a142a0826dd80'
                        key: {
                            list_id: {
                                id: 'ba938ed0c97849539ad1f6585fc8a619'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '8d37871e51c6413ba9e49acbf77f05d1'
                                        key: {
                                            name: 'upcoming_trips'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1e4a40410a224426967966c937b5d7db'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                            value: 'pending_approval'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1edec4eac61148259d46d37059f3a6e1'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'occurred_at'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '1f1566329fa74058b85137e062d74226'
                        key: {
                            name: 'x_2329604_tour_tra.approver'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1fdbceb1c5184e4086ed94319769e23f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'reference'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1fe532c1138b4e07beacdb5c80517c5d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '2049bc959d414fbd9f87f46a8db9873f'
                        key: {
                            table: 'x_2329604_tour_tra_travel_request'
                            short_description: 'Show passport and visa details for international trips'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '20a47faadf964645ad13f72b404acd08'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2158133909db4d4e9e32a5c7d1cc407b'
                        key: {
                            list_id: {
                                id: '24a7cd99bcd445dab82ade020db406c2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_traveler'
                                    view: {
                                        id: '01e7c0d9aea2438bbe3afbc5f7545aea'
                                        key: {
                                            name: 'travelers'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'traveler_role'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2278291bc1314075931e31a4f849f8b0'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'request_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '227cdedf22464dfba0adcbd767561c47'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '227ee150204645eabffdc14165a03f37'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '24a7cd99bcd445dab82ade020db406c2'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            view: {
                                id: '01e7c0d9aea2438bbe3afbc5f7545aea'
                                key: {
                                    name: 'travelers'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '24d43caa0d294c26acf5917f6c280d25'
                        key: {
                            list_id: {
                                id: '2e37d3b594e140b8bc4a3cc170eba4a2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_cost'
                                    view: {
                                        id: '02642c9ce210457ebc14f2ab01255075'
                                        key: {
                                            name: 'travel_spend'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'cost_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '24f4ba284828407897a14c2ddb284ea1'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_external_reference'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '25b991f9871240208f4d97d1bc5b31d4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'destination_city'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '265f9d284c964c45956984f05e293884'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '29c4c7534480413f9518ddcc83683b2d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2a06412e77cd4f059fa5881286f4485a'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'category'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '2acc522e1ecc4f67a8182481d2932658'
                        key: {
                            table: 'x_2329604_tour_tra_travel_request'
                            short_description: 'Show Rental Car Size for car rentals'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2ad1f21adce949288746e60c93117a7e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2b093457e08d40d092f7f6aa1010c475'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'external_reference'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b586bdc94c7471d9ed1890061c2e1bc'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'from_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2be67b3fd3f44554aceb80467c9175c5'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '2d77848011dc402a88b116c1244bbc34'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2df165d9a8bf4436a9d1c960c638dab8'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'purpose'
                            value: 'promo_appearance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '2e37d3b594e140b8bc4a3cc170eba4a2'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            view: {
                                id: '02642c9ce210457ebc14f2ab01255075'
                                key: {
                                    name: 'travel_spend'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2e477cfffbf240c9b3059d570f63100c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2eef9919c24e46aba50fdbd875de2af2'
                        key: {
                            list_id: {
                                id: '4563f6f84a06417fb61edbe9f6c2e863'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_booking'
                                    view: {
                                        id: '21ab96d1e4f94d538d5663235d64d2a5'
                                        key: {
                                            name: 'bookings'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'itinerary_url'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2f02c07e042441c59a1754272cb8604e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_role'
                            value: 'crew'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2f43986b56894fd3b7e787036022205a'
                        key: {
                            sys_ui_section: {
                                id: '9d7b7234dff54dec862ce56c0810e195'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rental_car_size'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3049f126d6c145748310f2675a764ca8'
                        key: {
                            list_id: {
                                id: '2e37d3b594e140b8bc4a3cc170eba4a2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_cost'
                                    view: {
                                        id: '02642c9ce210457ebc14f2ab01255075'
                                        key: {
                                            name: 'travel_spend'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'amount'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3153a1f2323a4e2896b096826cba47f5'
                        key: {
                            list_id: {
                                id: '24a7cd99bcd445dab82ade020db406c2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_traveler'
                                    view: {
                                        id: '01e7c0d9aea2438bbe3afbc5f7545aea'
                                        key: {
                                            name: 'travelers'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '31bcb2bc549a4bbbac8347a6818ae84d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'department'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '32efb27d17254fb3b15f83cebfcc37e6'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '34000fea0b684c3fb62e95344e9679cb'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '365778e3672f4394a3dbdf9754beb592'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_enabled'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '36fd434044284f47a0baa7357f7e73a4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_provider'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '37286fb9d4704f17b80ea7f413e0ea85'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'category'
                            value: 'lodging'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '37753982e7664cddb9cce5a15a2bc3a2'
                        key: {
                            sys_security_acl: '655cf86d1e8f48eb9b4f01dc6831d978'
                            sys_user_role: {
                                id: '1f1566329fa74058b85137e062d74226'
                                key: {
                                    name: 'x_2329604_tour_tra.approver'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '3823ae027cc84cacb60c8e8a7cd71b23'
                        key: {
                            name: 'x_2329604_tour_tra.travel_administrator'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '39251bd1d99543fb85d1d3c86cdcba8d'
                        key: {
                            document_key: '08d7ff38fc104076bf2470bcd01fbd4d'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a6a6318cd0b4702abd4831e7f035186'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3b7c8bdb3d0046fa8050f92c77bbecf8'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            caption: 'International Travel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3b8ee0f73d514d22b0fddeeebc859394'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'cost_center'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f504065867149c2ab3838315c5e51ad'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_role'
                            value: 'primary'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3f8829d2a3654821839cec6dd78a020f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'provider'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4078f346135f421ca7eea196281f6880'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4189b27f296a4617bf69a09404272429'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'occurred_at'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '418b0ffc2f574470a6eed5509a0dce79'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'cost_type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '42099dc97209485b8a9e6fd8ad00d82e'
                        key: {
                            list_id: {
                                id: '4563f6f84a06417fb61edbe9f6c2e863'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_booking'
                                    view: {
                                        id: '21ab96d1e4f94d538d5663235d64d2a5'
                                        key: {
                                            name: 'bookings'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'booking_status'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '444f528a444d468c9da7499acacf5fe2'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '4563f6f84a06417fb61edbe9f6c2e863'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            view: {
                                id: '21ab96d1e4f94d538d5663235d64d2a5'
                                key: {
                                    name: 'bookings'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4680736d6d9a4e8fbdb7515a9b6c7d36'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'actor'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '469c8327d2154611ab9601ac0a5835e8'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '476bcb611d5a48b8a4191cd6ce9a5639'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'purpose'
                            value: 'tour_leg'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '47880e79b99a4e7ea1efaa3c61c0f2ff'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'departure_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4791298658d24c789a20659e06e4041f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'amount'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '484d965e66f044b0babbfdaef5a71b31'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'actor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '4a9fbf6e20054560840fa876865350ac'
                        key: {
                            sys_ui_action: '90acc18322f9471c88ed2d9b03b3436a'
                            sys_user_role: {
                                id: 'fc475d43962e45b4984e07ccdb585e91'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b6423fb9b5e4bdb817f43fbeddfa7b2'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'visa_required'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b7639144ca7445bb7d56bd0052cec32'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'passport_expiration_date'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '4bf34d85fd6e433ca313fc8d96b55481'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            caption: 'Justification'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4c773f3da8d64fb1bd79a1c702bdb017'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4ee177ce47754fb09f1c3ac7fa04579b'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                            value: 'resubmitted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ffa92f620274f878228f18235d8ea4f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'external_reference'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '51606a4d2286478dad3136bf6b6afa7c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '520126061bc141dd86071979590a3ec1'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '52644a8de56e454eb356e2dcc9e92579'
                        key: {
                            list_id: {
                                id: '4563f6f84a06417fb61edbe9f6c2e863'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_booking'
                                    view: {
                                        id: '21ab96d1e4f94d538d5663235d64d2a5'
                                        key: {
                                            name: 'bookings'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '52a47758789f4e6db45db38afc725931'
                        key: {
                            sys_ui_section: {
                                id: '4bf34d85fd6e433ca313fc8d96b55481'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'estimated_total_cost'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '537c053d717c4688a8c3b958924f0107'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'passport_expiration_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '55e6f9fb31ee4bef8a0392250eab82c3'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'destination_city'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '56119ab066de4fcb9830a40ab08d0321'
                        key: {
                            list_id: {
                                id: 'ba938ed0c97849539ad1f6585fc8a619'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '8d37871e51c6413ba9e49acbf77f05d1'
                                        key: {
                                            name: 'upcoming_trips'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'destination_city'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5795bd43cc254984a1acfbc022be8c7c'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'estimated_total_cost'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '57dcc6c7ebbf486496ccb8204e908767'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
                            value: 'full_size'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '59378dd231e14c37bc3c157b9978b376'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'transportation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5b74cae53b174b639c5bffacc12bfaef'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5bce5cb621ee4ae89e982b756ff7bb8c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'cost_type'
                            value: 'estimated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5cffc00b67914d8083b1a1d71cc03b6d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e213ed605ab457eb584807db1e36a5a'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'requester'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5e65b7549e4d4e478e7da419a3830391'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5fbb09df8d91423cbf88221a21fbf115'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_role'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '619d6de3a9f74d2c996edaf4a5f4c74b'
                        key: {
                            ui_policy: {
                                id: '2049bc959d414fbd9f87f46a8db9873f'
                                key: {
                                    table: 'x_2329604_tour_tra_travel_request'
                                    short_description: 'Show passport and visa details for international trips'
                                }
                            }
                            field: 'visa_required'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '62b6bf43cb844c3f921e692e691ae131'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'occurred_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '62bf972ddb9840dca4309902be55c26e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '62f2edc436df4fa39dc80d0da580c04e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'decision_comments'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '646afabbd7d149da994c9cf91f697e4c'
                        key: {
                            document_key: '3aa4f6beb07041baa8edb00ce5a5095d'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '656dcde396af40ca8b8326a361b3b21c'
                        key: {
                            sys_security_acl: '655cf86d1e8f48eb9b4f01dc6831d978'
                            sys_user_role: {
                                id: '3823ae027cc84cacb60c8e8a7cd71b23'
                                key: {
                                    name: 'x_2329604_tour_tra.travel_administrator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '658f028dec1c4531bf609f46e3863152'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'purpose'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '65c65099604f420b9cb46b3f675b39e4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_role'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '664f99f8ef8245dda21b01c4a7d78b84'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_status'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '67ec7e869c234d489401418b62564834'
                        key: {
                            ui_policy: {
                                id: '2049bc959d414fbd9f87f46a8db9873f'
                                key: {
                                    table: 'x_2329604_tour_tra_travel_request'
                                    short_description: 'Show passport and visa details for international trips'
                                }
                            }
                            field: 'passport_expiration_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '683e612e5db649bab7758dbece19dd08'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6865922293b7435891cc9ea16104b281'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_idempotency_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '6bd80d91cd8a4e4b84d6732210f60b40'
                        key: {
                            id: '08d7ff38fc104076bf2470bcd01fbd4d'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '6c00a66ab83f494b90d2a375076055d8'
                        key: {
                            sys_ui_action: 'a46e0b431c964d86ada34616e66086dc'
                            sys_user_role: {
                                id: '3823ae027cc84cacb60c8e8a7cd71b23'
                                key: {
                                    name: 'x_2329604_tour_tra.travel_administrator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6dd1517d2c7b4c9388ecda0a42736743'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'operation'
                            value: 'create_request'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6e6678cb313b4303bc4610a3ff8ff4f4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6ed60e3cabbf4a608370ce2992a4538f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'manager_snapshot'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6f537f1e5bd04e0c92453b41d3b804b6'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6f5597d8d89b42c899ca1d14f44501e5'
                        key: {
                            document_key: '3ccbc117c14349fdb1865b2846e64258'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '71dd93d42c104a05bb2ac02464a1949f'
                        key: {
                            ui_policy: {
                                id: '2acc522e1ecc4f67a8182481d2932658'
                                key: {
                                    table: 'x_2329604_tour_tra_travel_request'
                                    short_description: 'Show Rental Car Size for car rentals'
                                }
                            }
                            field: 'rental_car_size'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '71e899c04c384adbbb00d5f3d3d8c07d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_status'
                            value: 'retrying'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72665fcf8ceb4c64bc917d807ac38e94'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '729e2fb6f64d4192bb3c7891a2c148a5'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_reference'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7398125af1534218837f6c2ad9df3402'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_status'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '74ae264fad6d4986b00117be0b74f083'
                        key: {
                            sys_ui_action: 'ecf68ec74ac845d19a74ef852be6aa33'
                            sys_user_role: {
                                id: '1f1566329fa74058b85137e062d74226'
                                key: {
                                    name: 'x_2329604_tour_tra.approver'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7518f64757744987b45cc86a324e9b33'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '759f7cb991844de9a596e193f1da7249'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '764aec24384845db918bd46113049d01'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'provider'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7664e7137cb6454790ca80f663525cfb'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '76cf4e7d2a2c44f29c13f93d0c9282d9'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'comments'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7703528f441a4ddaaa5e6108097c64cf'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_reference'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '7724cbd444e04e289f33c377d428d7b3'
                        key: {
                            table: 'x_2329604_tour_tra_travel_request'
                            short_description: 'Show Mileage Estimate for personal vehicles'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '772d0011651b470b8caff6aa87611815'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'transportation'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '78343add80ba43179ce39408edfb0dbd'
                        key: {
                            document_key: '3ccbc117c14349fdb1865b2846e64258'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '78343dc1fff149a08ab84391e52e4606'
                        key: {
                            sys_ui_action: '6a6a3f1f09db495a845a5262c3a60180'
                            sys_user_role: {
                                id: '1f1566329fa74058b85137e062d74226'
                                key: {
                                    name: 'x_2329604_tour_tra.approver'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7995f4bef3eb48678e70414b24f23517'
                        key: {
                            sys_ui_section: {
                                id: 'b733f798e86f4db792da22940c8e529d'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'return_date'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '79bad429d94e499cb46cd987202657f0'
                        key: {
                            sys_ui_section: {
                                id: '9d7b7234dff54dec862ce56c0810e195'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'transportation'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7c3d3eb30fa2431da448c9d2674b9787'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'category'
                            value: 'airfare'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7deedc51131948c2af7878bb72e97e12'
                        key: {
                            document_key: '3aa4f6beb07041baa8edb00ce5a5095d'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7ee33b428b014ef5b608524b13f7a14f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'comments'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8143ce2829ac4e78841afe7e30ded19d'
                        key: {
                            id: '3aa4f6beb07041baa8edb00ce5a5095d'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '882dca78a4e34a8f946cec80f4831585'
                        key: {
                            sys_ui_form: {
                                id: '8b0cedd831904770ac3fa9e751557a46'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'b733f798e86f4db792da22940c8e529d'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '88566362ff8d4862a4fe2ce38b6fd063'
                        key: {
                            list_id: {
                                id: '24a7cd99bcd445dab82ade020db406c2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_traveler'
                                    view: {
                                        id: '01e7c0d9aea2438bbe3afbc5f7545aea'
                                        key: {
                                            name: 'travelers'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'traveler'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '88a59346a5e34161b11ce0699dfaeae1'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '88da3c00cc0948bc8dcde55514ee0884'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '897901e7d21941b59cfe5f083b15f1c4'
                        key: {
                            list_id: {
                                id: 'ba938ed0c97849539ad1f6585fc8a619'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '8d37871e51c6413ba9e49acbf77f05d1'
                                        key: {
                                            name: 'upcoming_trips'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'departure_date'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '89ee08ac858444eb841c81cc821a1c72'
                        key: {
                            test_suite: '5d048d33f50547579aa77034cd7f5ef0'
                            test: 'c8191fe235e34037bebaa4bc89a17b3b'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '8a83c61cfa10488bbe6567b3ebabcf7f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '8b0cedd831904770ac3fa9e751557a46'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8c0ad28a4ec4473d94b629abe491c145'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8dc92d2772ba4e81a334b48a863b113c'
                        key: {
                            sys_ui_section: {
                                id: '3b7c8bdb3d0046fa8050f92c77bbecf8'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'international_trip'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8e0a52ca16204828a58a17193e5e38f7'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8e2ad640409c42fc8ce91d813b8a72b6'
                        key: {
                            id: '3ccbc117c14349fdb1865b2846e64258'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8e3a0d5e75ba4e8e8101ed4bf97796d2'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'transportation'
                            value: 'flight'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8efbfd29929b43ffba07b1ee54b3759b'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'currency'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '8f1031ff0d254754b4a2533528b711e7'
                        key: {
                            test_suite: '9083d4dcf9bf475c93315193e82ed75c'
                            test: '55a4fd8c0a9c42d8ad1f1c9bec29dddc'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '8f17528f92e94536bd2790f768652900'
                        key: {
                            sys_ui_form: {
                                id: '8b0cedd831904770ac3fa9e751557a46'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '9d7b7234dff54dec862ce56c0810e195'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8f9c3a32a4f7429c807696de251f5f56'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                            value: 'submitted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '90227f50b24f47869ac69c45568d9ba1'
                        key: {
                            test_suite: '5d048d33f50547579aa77034cd7f5ef0'
                            test: '10d1094758044f3c9977ce3ca7fb6c15'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9044334d22ab4bbfa405a27fd97d6c2a'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'category'
                            value: 'ground_transport'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '91cb086cea1343579804d3760209bdba'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '922ac7a5d95149359d4a431b436c8c9f'
                        key: {
                            list_id: {
                                id: '4563f6f84a06417fb61edbe9f6c2e863'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_booking'
                                    view: {
                                        id: '21ab96d1e4f94d538d5663235d64d2a5'
                                        key: {
                                            name: 'bookings'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'booking_reference'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '926a0bb189c24dadadab19afbcc3bc43'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93e9291703c54cd3adcf56f11b912569'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '948bb279fe504e9dbd923101288977ed'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'provider'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '962b564fc2334010bc92f615150d6118'
                        key: {
                            sys_security_acl: '655cf86d1e8f48eb9b4f01dc6831d978'
                            sys_user_role: {
                                id: 'fc475d43962e45b4984e07ccdb585e91'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '962c67ec9071408baded254de19c9ff4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'return_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97bf6623b88d4f91811b2c7414b5c770'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '98341f9636194312ab25349d0a45bfab'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'last_error'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '9986c10d752543c1b750ea0b062b731c'
                        key: {
                            name: 'x_2329604_tour_tra.requester'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9a1a4a91131a470d9fdd247f0a69b14f'
                        key: {
                            sys_security_acl: '655cf86d1e8f48eb9b4f01dc6831d978'
                            sys_user_role: {
                                id: 'd93638db8df5464dbb05901769b751d7'
                                key: {
                                    name: 'x_2329604_tour_tra.application_administrator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9a6c67bfb49642eaa021f0362426ac24'
                        key: {
                            document_key: '120da691aa694907b23969e49bc27d05'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '9afa80ded6f040f084b6d90587938fbd'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9b0621a00ac342949c22fe6e8432ba14'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'to_state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9bb68bd51f1b40da9acb90add7d59273'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '9c991ffbdf8248d097d7f8d61abc1942'
                        key: {
                            sys_ui_action: '6a6a3f1f09db495a845a5262c3a60180'
                            sys_user_role: {
                                id: 'fc475d43962e45b4984e07ccdb585e91'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '9d7b7234dff54dec862ce56c0810e195'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            caption: 'Travel Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9f39b2b224374b7a9a2d3ece944ebe46'
                        key: {
                            sys_security_acl: '96b00c4beb634a6d868cdeb65709b48f'
                            sys_user_role: {
                                id: 'fc475d43962e45b4984e07ccdb585e91'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f6554a7ab854ab286aa1c25c635de19'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f79b8a0bdca4d2a9e260a78467d83fc'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'last_error'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9f7edaca5ac0433ea0ddc20aa8fd62fc'
                        key: {
                            sys_ui_section: {
                                id: 'b733f798e86f4db792da22940c8e529d'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'destination_city'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f82ee1a9c4346b08fbf9bff14c7a4ab'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'payload_summary'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a07ab96804dd4554b14abbcdf6386699'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'operation'
                            value: 'cancellation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a158a2fa21174956a35d50144c91c8a9'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'submitted_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a2f8dbf94d8541f59f96de4ce4389eee'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'return_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a319f0aebd304a6bb940fb95afe5200b'
                        key: {
                            list_id: {
                                id: '2e37d3b594e140b8bc4a3cc170eba4a2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_cost'
                                    view: {
                                        id: '02642c9ce210457ebc14f2ab01255075'
                                        key: {
                                            name: 'travel_spend'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'reference'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a5339afc2c0943e09374c449d044f63b'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a604b5fcfa58489ebf564ca981eea31e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'reference'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'a737c87296c24f8a87cc5df5e9c66883'
                        key: {
                            sys_ui_action: '90acc18322f9471c88ed2d9b03b3436a'
                            sys_user_role: {
                                id: '9986c10d752543c1b750ea0b062b731c'
                                key: {
                                    name: 'x_2329604_tour_tra.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a742b1b6fe634a4ca853aa8ad9f8df42'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'itinerary_url'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a7a4388f888241b19baf817687fe2caf'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'business_justification'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a85a241cfa75459db87fdcce03518edd'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'estimated_total_cost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a987e314c3534643b8e543098b035587'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'request_item'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ab93ce9fa7464d82b489edb21eeb732a'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'manager_snapshot'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac8e8e199d0e49b7a94d328f4666571d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'visa_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'acb45ab2dbf64b1e8f20a97e2987e9c7'
                        key: {
                            list_id: {
                                id: '2e37d3b594e140b8bc4a3cc170eba4a2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_cost'
                                    view: {
                                        id: '02642c9ce210457ebc14f2ab01255075'
                                        key: {
                                            name: 'travel_spend'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'category'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'adfaa724fc3e4ffdbae9033006d3c777'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ae78994b94f1457585e717ae60d96cc4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'flight_class'
                            value: 'premium_economy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ae8322dc3c35432b993d82a2dc875de2'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'mileage_estimate'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'afb068b6a20b4f078865dafe0947ec9b'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_external_reference'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'afc77fd3fe7f4fdd83844bdcb4881ef2'
                        key: {
                            list_id: {
                                id: 'ba938ed0c97849539ad1f6585fc8a619'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '8d37871e51c6413ba9e49acbf77f05d1'
                                        key: {
                                            name: 'upcoming_trips'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'return_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b0b1fcef817c4b06bb3cb59605d61098'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b24a289e19934511a31a18505cb27db9'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'to_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b259d43a1b934ebe87af9bd8e697bd65'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b26f858a15084053aaa58f37ed42c2df'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'cost_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b2b7ea6dfc79487f9f7cabcf3d33d753'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2f5fff35be540b29662f860b52c7c98'
                        key: {
                            sys_ui_section: {
                                id: '3b7c8bdb3d0046fa8050f92c77bbecf8'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'passport_expiration_date'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b338e0c6a72648fa917313ee1fef7209'
                        key: {
                            document_key: '120da691aa694907b23969e49bc27d05'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b35fffb2bbfb44769310e9dad3ab7212'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'departure_date'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b3861d1e709141b591fa517e9f32423e'
                        key: {
                            sys_ui_section: {
                                id: '3b7c8bdb3d0046fa8050f92c77bbecf8'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visa_required'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b44f852379894a749439b88a28bc3877'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b456534c8e2f4677a3d59af277ea9d47'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
                            value: 'suv'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b494b3452e2f4d199cb58ed42c20628c'
                        key: {
                            list_id: {
                                id: '24a7cd99bcd445dab82ade020db406c2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_traveler'
                                    view: {
                                        id: '01e7c0d9aea2438bbe3afbc5f7545aea'
                                        key: {
                                            name: 'travelers'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'traveler_name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4aaba3995694e82b6d984394789b8c6'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_enabled'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'b4c4eaa06d5049e1afbc59271fc625d8'
                        key: {
                            sys_ui_action: '174999b2fae345e6bea4163f8128540c'
                            sys_user_role: {
                                id: '1f1566329fa74058b85137e062d74226'
                                key: {
                                    name: 'x_2329604_tour_tra.approver'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5a226dc7aa14db7bd1bc83a85a16770'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_role'
                            value: 'artist'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b5abb4599e05494392450593178f28ff'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_status'
                            value: 'sent'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'b733f798e86f4db792da22940c8e529d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            caption: 'Trip Basics'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'b7a805ff879941369731e16d71f85471'
                        key: {
                            table: 'x_2329604_tour_tra_travel_request'
                            short_description: 'Show Flight Class for flight travel'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'b7e96c6051ba437f8bf5499d0c883fc7'
                        key: {
                            sys_ui_action: '22bf3e65822641f68abb6eeff0d3f818'
                            sys_user_role: {
                                id: 'fc475d43962e45b4984e07ccdb585e91'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b89a82989f4d484182f7b813118c3464'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'international_trip'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b91f763d5e1b47108f69c646b616db6b'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b952b473e1764b428ed8076f66f6f460'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_status'
                            value: 'changed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'b9fd7cad922d4d2dbdb6eb1c89af21c6'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'ba938ed0c97849539ad1f6585fc8a619'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            view: {
                                id: '8d37871e51c6413ba9e49acbf77f05d1'
                                key: {
                                    name: 'upcoming_trips'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'bb2ff47bd6164d358020fb898a6470b6'
                        key: {
                            test_suite: '5d048d33f50547579aa77034cd7f5ef0'
                            test: 'fbc0559c2d95477f99be0bc034c3ca9b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bd363e6910a541f9a3c6ef78eb8c24a9'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bd67bbff40fb4663bf32d3d5a7a2cb56'
                        key: {
                            list_id: {
                                id: '4563f6f84a06417fb61edbe9f6c2e863'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_booking'
                                    view: {
                                        id: '21ab96d1e4f94d538d5663235d64d2a5'
                                        key: {
                                            name: 'bookings'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'provider'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'bda4f1758b57405eb063fecbe42e550e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bdcdcbb8963f41acae351d3d38f062f6'
                        key: {
                            sys_ui_section: {
                                id: 'b733f798e86f4db792da22940c8e529d'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'title'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'be67dc182e7e4f9ca653b15a5dee5d85'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                            value: 'draft'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bf7d7515b98d4558a6f24c85102c3ba6'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bf9c2da77b034aec864868287272d457'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'department'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bfb0252ae60846c0a5c9b551ab21e64c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'cost_center'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c2c01341c4164cff9f01cf51a8a08476'
                        key: {
                            sys_ui_section: {
                                id: 'b733f798e86f4db792da22940c8e529d'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'purpose'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c422bd957d0845a7a64172fd4d745ef5'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c52945e7a90c4362b6e5333a41b5bd7a'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'attempt_count'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c67156f721024d37861cf5bd58f60fca'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c6ab7f9af2b8417e95863c17046fda5c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'operation'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c7857cf26dbc44869616f2b5e3c8e0e4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_role'
                            value: 'guest'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c7c1243931a148af9c4715542c888a49'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'estimated_total_cost'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c7e55bd566e2426cab72843d76237aed'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c7efd92861804edea8f5c5657162b83d'
                        key: {
                            ui_policy: {
                                id: '7724cbd444e04e289f33c377d428d7b3'
                                key: {
                                    table: 'x_2329604_tour_tra_travel_request'
                                    short_description: 'Show Mileage Estimate for personal vehicles'
                                }
                            }
                            field: 'mileage_estimate'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c834824480eb435fbc91c6ff3a2822ca'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'transportation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c9128bbfbd8a4838830435a9cf6f6c74'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'purpose'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c9bfbc0172c1480783a2186191c80649'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'cost_type'
                            value: 'actual'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'caad31af18374aada9b902141a15bd55'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cad37762cdb54ae48f35863b2fbf2740'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc64e13baba24f98ac05e6fbf9dccb78'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'provider'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ce4bfeea2d1249aba5bafc74edf699d1'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
                            value: 'compact'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd050cc518ffc43f7907c59322bab625b'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'amount'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd0e4f2542a90440487e5038a7352e991'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'status'
                            value: 'sent'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd15acc8c87ef411fa82242dbcc94d39c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_status'
                            value: 'not_booked'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd1722e9f5658485092facfff39dcca29'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd18358e38e8343279d5698824f1fc77f'
                        key: {
                            list_id: {
                                id: '24a7cd99bcd445dab82ade020db406c2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_traveler'
                                    view: {
                                        id: '01e7c0d9aea2438bbe3afbc5f7545aea'
                                        key: {
                                            name: 'travelers'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd1866b7d14524cbab69ebfba39beea7e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                            value: 'returned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd24349a03f8542ebbd375bafc65c452e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_status'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd2dfe7b9e29449a2a248f95d04d7ee6e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'decision'
                            value: 'submitted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd3dcd0a021bd4977911fd3bb66db55ac'
                        key: {
                            document_key: '08d7ff38fc104076bf2470bcd01fbd4d'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd472711a16b44697bd9aed87fd0e080e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_endpoint'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd50d7216ff244e8fa56c36c8d1023e1c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd569c07974b24932a853a6ea8e59fac5'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'operation'
                            value: 'retry_request'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd6076059157b40ee83b0e599c9d039f4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'transportation'
                            value: 'personal_vehicle'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd61128a7f473489e87518e9bf93f4218'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'requester'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'd62c8e8c1d654f2283bf51238b06054e'
                        key: {
                            sys_ui_action: 'a46e0b431c964d86ada34616e66086dc'
                            sys_user_role: {
                                id: 'fc475d43962e45b4984e07ccdb585e91'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd7c458d3555c43e5a56ce92015ecec1a'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'from_state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd887fbe1046f4aa4bb8d5aa96360cea9'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'approval_task'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'd9008e161d554ad1b7c4f828861fc001'
                        key: {
                            cat_item: 'f822b93ed3754c8db40e90306da6c9ad'
                            variable_set: 'NULL'
                            name: 'travel_request_id'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'd93638db8df5464dbb05901769b751d7'
                        key: {
                            name: 'x_2329604_tour_tra.application_administrator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9c69e5f8b5844e0a5602d26d5619622'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'da5249e3cb044f97928395ba3ae3871a'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'operation'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'db60b8e559004ee490ecce39802d0cd0'
                        key: {
                            sys_ui_section: {
                                id: '4bf34d85fd6e433ca313fc8d96b55481'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_justification'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dc180b9ccb814774b6c1c5ea01125193'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'traveler'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dc4cf45d268b43b4a4ffdc79df08bed8'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'idempotency_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'dd1afd295b5c40a7844477affa544ff1'
                        key: {
                            list_id: {
                                id: 'ba938ed0c97849539ad1f6585fc8a619'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '8d37871e51c6413ba9e49acbf77f05d1'
                                        key: {
                                            name: 'upcoming_trips'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de797e494f4d491896d46deb9cb0c53f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'df338ba3597a45319b620b33600dd25f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'purpose'
                            value: 'festival'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'df371ebe6bc64ea3835cbcf4c27117d6'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'transportation'
                            value: 'car_rental'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e00094965ee64193bd448e9ec3d58613'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'mileage_estimate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'e3ae84b508e14ab8994b799897c63254'
                        key: {
                            sys_ui_form: {
                                id: '8b0cedd831904770ac3fa9e751557a46'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '3b7c8bdb3d0046fa8050f92c77bbecf8'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e485721033b84daeba85cb36aeaf0343'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4d45f8b575a4cca93c84d678733e261'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'operation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e52c8f33097f492ab165888959992d6d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e5908f48a46d4da0a9ac4b591a7ef943'
                        key: {
                            list_id: {
                                id: 'ba938ed0c97849539ad1f6585fc8a619'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '8d37871e51c6413ba9e49acbf77f05d1'
                                        key: {
                                            name: 'upcoming_trips'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e60c671924cc47c89abd2a72f6a51776'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'decision_comments'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e81a012c67dd464d928a4c74e8d3e0a5'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'flight_class'
                            value: 'economy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e8e3b3c3e5874120afbcd6872d738ddf'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e8f36e192d47405695f155fde90ebf83'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'flight_class'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ea735de1cf664f82827679a9d55492d0'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'booking_status'
                            value: 'booked'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ea8c3da3c50841cfa391271a04325252'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'international_trip'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eab4f5db0b6346c6ae0e1dd5006de468'
                        key: {
                            sys_ui_section: {
                                id: 'b733f798e86f4db792da22940c8e529d'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'departure_date'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eab85956873f40a99250b8af7fddb599'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ead46d7c95cc4f93b01d2384899847f8'
                        key: {
                            list_id: {
                                id: '2e37d3b594e140b8bc4a3cc170eba4a2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_cost'
                                    view: {
                                        id: '02642c9ce210457ebc14f2ab01255075'
                                        key: {
                                            name: 'travel_spend'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'currency'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'ee109633ec72439497b696b503fd0c4c'
                        key: {
                            sys_ui_action: '22bf3e65822641f68abb6eeff0d3f818'
                            sys_user_role: {
                                id: '9986c10d752543c1b750ea0b062b731c'
                                key: {
                                    name: 'x_2329604_tour_tra.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ee17a314dc0e46028b7fa549f572260f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ee8dd463988140adabe8efb836eb7631'
                        key: {
                            list_id: {
                                id: '2e37d3b594e140b8bc4a3cc170eba4a2'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request_cost'
                                    view: {
                                        id: '02642c9ce210457ebc14f2ab01255075'
                                        key: {
                                            name: 'travel_spend'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f0ead3c88dca4259b8b2d63cb6e195ac'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f19ab72214ee43358fb392b68d1f8ce7'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_traveler'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f226a541453346219347263cf56bec55'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f24522a309054b80898d2f74f87d3ea6'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_booking'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f277f9285a8c4f8f808fcf5ecd521153'
                        key: {
                            list_id: {
                                id: 'fd28ba2d27ab477e842d698bfde59dad'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '5977b3d8421745acbc33f4ac7c846a8a'
                                        key: {
                                            name: 'pending_approvals'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'approver'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f2e183e9f9a84a3f9d4ccdbd852c7b87'
                        key: {
                            sys_ui_section: {
                                id: '9d7b7234dff54dec862ce56c0810e195'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'flight_class'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f383c0409a7a42f3b60c470387ac2500'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'currency'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f44bbe1b724b49e4bac90fb8a75bd87a'
                        key: {
                            list_id: {
                                id: 'ba938ed0c97849539ad1f6585fc8a619'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: '8d37871e51c6413ba9e49acbf77f05d1'
                                        key: {
                                            name: 'upcoming_trips'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f5c61436938046aaa7561f5113406ebf'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'approver'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f6102793e5394d1f8255cb7812e40c0f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'approval_task'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f616bb8547e940b8aa4ee4855c017e6e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
                            value: 'mid_size'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f78095683a1b45f39f2ea6c54100d1c9'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_transition'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f7943e44d40a415a9c88fb1bfe83cbbc'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'departure_date'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'f7f73bbeb87b4d25aea58a7d88dec7d3'
                        key: {
                            ui_policy: {
                                id: 'b7a805ff879941369731e16d71f85471'
                                key: {
                                    table: 'x_2329604_tour_tra_travel_request'
                                    short_description: 'Show Flight Class for flight travel'
                                }
                            }
                            field: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f9dbf32b89ad4f24b137da96312ac74c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f9f6bc0b77ab432e910d75029fa725f1'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'state'
                            value: 'returned_for_changes'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fa942b10e2d04f01be4ad811be80750b'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'flight_class'
                            value: 'business'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'faf7c79110a749feadf4393a17deee55'
                        key: {
                            sys_ui_action: '174999b2fae345e6bea4163f8128540c'
                            sys_user_role: {
                                id: 'fc475d43962e45b4984e07ccdb585e91'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fc00fe811fe149cca4029f39be855d4c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_integration'
                            element: 'idempotency_key'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fcb4cd48a5a44a77bdd2a883f065fe18'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'integration_status'
                            value: 'not_configured'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'fd28ba2d27ab477e842d698bfde59dad'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            view: {
                                id: '5977b3d8421745acbc33f4ac7c846a8a'
                                key: {
                                    name: 'pending_approvals'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fd854d35b918424aa639e453d85d413c'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'purpose'
                            value: 'recording_session'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fe1df5a3f2024a8eba290cdd892558f1'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'category'
                            value: 'meals'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'fe383a7f6c474e5c8a80bfeef0f7c988'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request_cost'
                            element: 'cost_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fea4f7ce443b4d7c97d1fd75faf00e18'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'submitted_at'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'ff7f02afd8e44d40835c3b71e9aa23bf'
                        key: {
                            sys_ui_form: {
                                id: '8b0cedd831904770ac3fa9e751557a46'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '4bf34d85fd6e433ca313fc8d96b55481'
                                key: {
                                    name: 'x_2329604_tour_tra_travel_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
