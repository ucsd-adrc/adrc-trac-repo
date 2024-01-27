ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_consent_version                         VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_consent_version_date                    DATE;
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_procedure_agree_consent_autopsy_signed  VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_procedure_agree_consent_imaging_signed  VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_procedure_agree_lumbar_puncture_signed  VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN wants_diagnosis                                     VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN wants_neuropsych                                    VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN feedback_to                                         VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN feedback_by_email                                   VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN release_records_signed                              VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN release_records_physician                           VARCHAR(255); --take a look later, docs want timestamp
ALTER TABLE adrc.tbl_subject ADD COLUMN anniversary_mo                                      VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN anniversary_day                                     VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN anniversary_yr                                      VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN next_appointment_mo                                 VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN next_appointment_yr                                 VARCHAR(255);
-- + nia_status
-- + nia_status_reason
-- + nia_status_date
ALTER TABLE adrc.tbl_subject ADD COLUMN subject_status_adrc_xfer                            BOOLEAN;
ALTER TABLE adrc.tbl_subject ADD COLUMN subject_status_adrc_xfer_name                       VARCHAR(255);
-- + scheduling_notes
-- + adrc_year
-- + visit_location
ALTER TABLE adrc.tbl_subject ADD COLUMN visit_notes                                         TEXT;
ALTER TABLE adrc.tbl_subject ADD COLUMN informant                                           INTEGER;
ALTER TABLE adrc.tbl_subject ADD COLUMN dual_language_testing_required                      BOOLEAN;
ALTER TABLE adrc.tbl_subject ADD COLUMN ftd_forms                                           VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN dlb_forms                                           VARCHAR(255);
-- + downs_module_needed