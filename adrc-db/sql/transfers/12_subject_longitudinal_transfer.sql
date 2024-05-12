UPDATE adrc.tbl_subject AS dest
SET
    demographic_consent_version                         =  subject_demographic_consent_version,
    demographic_consent_version_date                    =  subject_demographic_consent_version_date,
    demographic_procedure_agree_consent_autopsy_signed  =  subject_demographic_procedure_agree_consent_autopsy_signed,
    demographic_procedure_agree_consent_imaging_signed  =  subject_demographic_procedure_agree_consent_imaging_signed,
    demographic_procedure_agree_lumbar_puncture_signed  =  subject_demographic_procedure_agree_lumbar_puncture_signed,
    wants_diagnosis                                     =  subject_wants_diagnosis,
    wants_neuropsych                                    =  subject_wants_neuropsych,
    feedback_to                                         =  subject_feedback_to,
    feedback_by_email                                   =  subject_feedback_by_email,
    release_records_signed                              =  subject_release_records_signed,
    release_records_physician                           =  subject_release_records_physician,
    uds_enrollment_date                                 =  "EntryEnrollmentDate",
    uds_last_visit_date                                 =  "EntryLastVisitDate",
    uds_next_date                                       =  "EntryNextDate",
    subject_status_adrc_xfer                            =  src.subject_status_adrc_xfer,
    subject_status_adrc_xfer_name                       =  src.subject_status_adrc_xfer_name,
    scheduling_notes                                    =  src."subject_demographic_in_other_UCSD_study_notes", 
    visit_notes                                         =  subject_visit_notes,
    informant                                           =  "Informant",
    dual_language_testing_required                      =  src.dual_language_testing_required,
    ftd_forms                                           =  "FTD_forms",
    dlb_forms                                           =  "DLB_forms",
    another_affiliated_center                           =  "AnotherAffiliatedCenter",
    transferred_to_and_from                             =  "TransferredToAndFrom",

FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;

SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));