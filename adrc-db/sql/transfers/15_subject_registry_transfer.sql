UPDATE adrc.tbl_subject AS dest
SET
    guid = LEFT("GUID", 255),
    ucsd_mrn = LEFT("subject_demographic_UCSD_med_rec_number", 255), -- VARCHAR(255): TRUNCATE
    demographic_study_partner = LEFT(subject_demographic_study_partner, 255), -- VARCHAR(255): TRUNCATE
    demographic_study_partner_adrc_long_id = "Informant",
    demographic_consent_caregiver = LEFT(subject_demographic_consent_caregiver, 255), -- VARCHAR(255): TRUNCATE
    demographic_agree_consent_surrogate_signed = LEFT(subject_demographic_agree_consent_surrogate_signed, 255), --VARCHAR(255): TRUNCATE
    surrogate_date = LEFT("Surrogate_Date", 255), -- VARCHAR(255): TRUNCATE
    consents_homebound = subject_consents_homebound,
    demographic_access_to_transportation = subject_demographic_access_to_transportation,
    demographic_agree_to_release_address_to_driver = subject_demographic_agree_transportation_info,
    demographic_agree_outside_contact = LEFT(subject_demographic_agree_outside_contact, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_experimental_medication = LEFT(subject_demographic_procedure_agree_experimental_medication, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_consent_autopsy = LEFT(subject_demographic_procedure_consent_autopsy, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_consent_autopsy_eyes = LEFT(subject_demographic_procedure_consent_autopsy_eyes, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_consent_autopsy_chord = LEFT(subject_demographic_procedure_consent_autopsy_chord, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_imaging = LEFT(subject_demographic_procedure_agree_consent_imaging, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_imaging_con = LEFT(subject_demographic_procedure_agree_consent_imaging_con, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_imaging_note = subject_demographic_procedure_agree_consent_imaging_note,
    demographic_procedure_agree_lumbar_puncture = LEFT(subject_demographic_procedure_agree_lumbar_puncture, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_lumbar_puncture_con = LEFT(subject_demographic_procedure_agree_lumbar_puncture_con, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_lumbar_puncture_note = subject_demographic_procedure_agree_consent_lumbar_puncture_note,
    demographic_procedure_agree_consent_pet_imaging = LEFT(subject_demographic_procedure_agree_consent_amyloid_imaging, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_pet_imaging_con = LEFT(subject_demographic_procedure_agree_consent_amyloid_imaging_con, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_pet_note = subject_demographic_procedure_agree_consent_pet_note, 
    demographic_procedure_agree_consent_saliva = LEFT(subject_demographic_procedure_agree_consent_saliva, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_saliva_con = LEFT(subject_demographic_procedure_agree_consent_saliva_con, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_saliva_note = subject_demographic_procedure_agree_consent_saliva_note,
    demographic_procedure_agree_consent_skin_punch = LEFT(subject_demographic_procedure_agree_consent_skin_punch, 255), -- VARCHAR(255): TRUNCATE
    demographic_procedure_agree_consent_tcd_pwv = LEFT(subject_demographic_procedure_agree_consent_tcd_pwv, 255), -- VARCHAR(255): TRUNCATE
    demographic_consent_comment = subject_demographic_consent_comment,
    dod = "DOD",
    time_died = LEFT("timeDied",255), -- VARCHAR(255): TRUNCATE
    cause_of_death = LEFT("CauseOfDeath", 255), -- VARCHAR(255): TRUNCATE
    where_died = LEFT("whereDied", 255), -- VARCHAR(255): TRUNCATE
    autopsy = LEFT("Autopsy", 255), -- VARCHAR(255): TRUNCATE
    autopsy_letter_date_sent = "AutopsyLetterDateSent",
    demographic_procedure_agree_body_donation = LEFT(subject_demographic_procedure_agree_body_donation, 255), -- VARCHAR(255): TRUNCATE
    path_id = "PATHID",
    non_adc_autopsy = private_pay,
    death_autopsy_notes = src.patient_type_notes,
    patient_type = LEFT(src.patient_type, 255), -- VARCHAR(255): TRUNCATE
    patient_type_notes = src.patient_type_notes,
    mortuary_plans = LEFT(src.mortuary_plans, 255) -- VARCHAR(255): TRUNCATE

FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;

UPDATE adrc.tbl_recruitment AS src
SET
    exclude_all_protocols = "ExcludeAll",
    exclude_all_date = recruitment_excluded_all_protocols_date,
    exclude_all_reason = recruitment_excluded_all_protocols_reason
FROM transfer.tbl_recruitment AS a
WHERE src.subject_id = a.subject_rec_id;

SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
