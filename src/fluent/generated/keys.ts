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
                    'tour-travel-menu': {
                        table: 'sys_app_application'
                        id: 'f5e483e4ba99406ca1acd7ef9b65294f'
                    }
                    'travel-request-create': {
                        table: 'sys_security_acl'
                        id: '7acdaf35cf4d4a9695e1f740fe926140'
                    }
                    'travel-request-delete-admin': {
                        table: 'sys_security_acl'
                        id: '96b00c4beb634a6d868cdeb65709b48f'
                    }
                    'travel-request-read': {
                        table: 'sys_security_acl'
                        id: 'b3c13f43fa5343c7bf3e74ae62b9cada'
                    }
                    'travel-request-write-own': {
                        table: 'sys_security_acl'
                        id: 'd0b2fa279f864d089bb2ceda32ad043c'
                    }
                    'travel-requests-module': {
                        table: 'sys_app_module'
                        id: '7aa96af4a1ce4a83920d67c8b22f4b0c'
                    }
                }
                composite: [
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
                        id: '0e453a4cee9a4cf585d238dc46f6a3ea'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'business_justification'
                            language: 'en'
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
                        table: 'sys_ui_policy'
                        id: '2049bc959d414fbd9f87f46a8db9873f'
                        key: {
                            table: 'x_2329604_tour_tra_travel_request'
                            short_description: 'Show passport and visa details for international trips'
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
                        table: 'sys_dictionary'
                        id: '25b991f9871240208f4d97d1bc5b31d4'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'destination_city'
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
                        table: 'ua_table_licensing_config'
                        id: '62bf972ddb9840dca4309902be55c26e'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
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
                        table: 'sys_dictionary'
                        id: '6f537f1e5bd04e0c92453b41d3b804b6'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'NULL'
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
                        table: 'sys_dictionary'
                        id: '91cb086cea1343579804d3760209bdba'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'title'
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
                        table: 'sys_choice_set'
                        id: '9afa80ded6f040f084b6d90587938fbd'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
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
                        id: 'a2f8dbf94d8541f59f96de4ce4389eee'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'return_date'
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
                        table: 'sys_documentation'
                        id: 'ac8e8e199d0e49b7a94d328f4666571d'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'visa_required'
                            language: 'en'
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
                        id: 'bd363e6910a541f9a3c6ef78eb8c24a9'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'flight_class'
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
                        id: 'c7c1243931a148af9c4715542c888a49'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'estimated_total_cost'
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
                        id: 'e8f36e192d47405695f155fde90ebf83'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'flight_class'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: 'ee17a314dc0e46028b7fa549f572260f'
                        key: {
                            name: 'x_2329604_tour_tra_travel_request'
                            element: 'rental_car_size'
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
