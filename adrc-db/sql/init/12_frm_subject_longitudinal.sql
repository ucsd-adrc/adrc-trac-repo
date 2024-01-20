ALTER TABLE adrc.tbl_subject ADD column demographic_consent_version                         varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_consent_version_date                    date;
ALTER TABLE adrc.tbl_subject ADD column demographic_procedure_agree_consent_autopsy_signed  varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_procedure_agree_consent_imaging_signed  varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_procedure_agree_lumbar_puncture_signed  varchar(255);
ALTER TABLE adrc.tbl_subject ADD column wants_diagnosis                                     varchar(255);
ALTER TABLE adrc.tbl_subject ADD column wants_neuropsych                                    varchar(255);
ALTER TABLE adrc.tbl_subject ADD column feedback_to                                         varchar(255);
ALTER TABLE adrc.tbl_subject ADD column feedback_by_email                                   varchar(255);
ALTER TABLE adrc.tbl_subject ADD column release_records_signed                              varchar(255);
ALTER TABLE adrc.tbl_subject ADD column release_records_physician                           varchar(255); --take a look later, docs want timestamp
ALTER TABLE adrc.tbl_subject ADD column anniversary_mo                                      varchar(255);
ALTER TABLE adrc.tbl_subject ADD column anniversary_day                                     varchar(255);
ALTER TABLE adrc.tbl_subject ADD column anniversary_yr                                      varchar(255);
ALTER TABLE adrc.tbl_subject ADD column next_appointment_mo                                 varchar(255);
ALTER TABLE adrc.tbl_subject ADD column next_appointment_yr                                 varchar(255);
-- + nia_status
-- + nia_status_reason
-- + nia_status_date
ALTER TABLE adrc.tbl_subject ADD column subject_status_adrc_xfer                            boolean;
ALTER TABLE adrc.tbl_subject ADD column subject_status_adrc_xfer_name                       varchar(255);
-- + scheduling_notes
-- + adrc_year
-- + visit_location
ALTER TABLE adrc.tbl_subject ADD column visit_notes                                         text;
ALTER TABLE adrc.tbl_subject ADD column informant                                           integer;
ALTER TABLE adrc.tbl_subject ADD column dual_language_testing_required                      boolean;
ALTER TABLE adrc.tbl_subject ADD column ftd_forms                                           varchar(255);
ALTER TABLE adrc.tbl_subject ADD column dlb_forms                                           varchar(255);
-- + downs_module_needed