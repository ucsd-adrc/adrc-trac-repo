DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject')) THEN
        UPDATE adrc.tbl_subject AS dest
        SET
            guid = src."GUID",
            ucsd_mrn = src."subject_demographic_UCSD_med_rec_number",
            demographic_study_partner = src.subject_demographic_study_partner,
            demographic_study_partner_adrc_long_id = src."Informant",
            demographic_consent_caregiver = src.subject_demographic_consent_caregiver,
            demographic_agree_consent_surrogate_signed = src.subject_demographic_agree_consent_surrogate_signed,
            surrogate_date = DATE(src."Surrogate_Date"),
            consents_homebound = src.subject_consents_homebound,
            demographic_access_to_transportation = src.subject_demographic_access_to_transportation,
            demographic_agree_to_release_address_to_driver = src.subject_demographic_agree_transportation_info,
            demographic_agree_outside_contact = src.subject_demographic_agree_outside_contact,
            demographic_procedure_agree_experimental_medication = src.subject_demographic_procedure_agree_experimental_medication,
            demographic_procedure_consent_autopsy = src.subject_demographic_procedure_consent_autopsy,
            demographic_procedure_consent_autopsy_eyes = src.subject_demographic_procedure_consent_autopsy_eyes,
            demographic_procedure_consent_autopsy_chord = src.subject_demographic_procedure_consent_autopsy_chord,
            demographic_procedure_agree_consent_imaging = src.subject_demographic_procedure_agree_consent_imaging,
            demographic_procedure_agree_consent_imaging_con = src.subject_demographic_procedure_agree_consent_imaging_con,
            demographic_procedure_agree_consent_imaging_note = src.subject_demographic_procedure_agree_consent_imaging_note,
            demographic_procedure_agree_lumbar_puncture = src.subject_demographic_procedure_agree_lumbar_puncture,
            demographic_procedure_agree_lumbar_puncture_con = src.subject_demographic_procedure_agree_lumbar_puncture_con,
            demographic_procedure_agree_consent_lumbar_puncture_note = src.subject_demographic_procedure_agree_consent_lumbar_puncture_note,
            demographic_procedure_agree_consent_pet_imaging = src.subject_demographic_procedure_agree_consent_amyloid_imaging,
            demographic_procedure_agree_consent_pet_imaging_con = src.subject_demographic_procedure_agree_consent_amyloid_imaging_con,
            demographic_procedure_agree_consent_pet_note = src.subject_demographic_procedure_agree_consent_pet_note,
            demographic_procedure_agree_consent_saliva = src.subject_demographic_procedure_agree_consent_saliva,
            demographic_procedure_agree_consent_saliva_con = src.subject_demographic_procedure_agree_consent_saliva_con,
            demographic_procedure_agree_consent_saliva_note = src.subject_demographic_procedure_agree_consent_saliva_note,
            demographic_procedure_agree_consent_skin_punch = src.subject_demographic_procedure_agree_consent_skin_punch,
            demographic_procedure_agree_consent_tcd_pwv = src.subject_demographic_procedure_agree_consent_tcd_pwv,
            demographic_consent_comment = src.subject_demographic_consent_comment,
            dod = src."DOD",
            time_died = src."timeDied",
            cause_of_death = src."CauseOfDeath",
            where_died = src."whereDied",
            autopsy = src."Autopsy",
            autopsy_letter_date_sent = src."AutopsyLetterDateSent",
            demographic_procedure_agree_body_donation = src.subject_demographic_procedure_agree_body_donation,
            path_key = src."PATHID",
            non_adc_autopsy = src.private_pay,
            death_autopsy_notes = src.patient_type_notes,
            patient_type = src.patient_type,
            patient_type_notes = src.patient_type_notes,
            mortuary_plans = src.mortuary_plans

        FROM migration.tbl_subject AS src
        WHERE dest.id = src.subject_rec_id;

        PERFORM SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
    ELSE
        RAISE NOTICE 'tbl_subject in 15_subject_registry_migration.sql missing, skipped';
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_recruitment')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_recruitment')) THEN
        UPDATE adrc.tbl_recruitment AS dest
        SET
            exclude_all_protocols = src."ExcludeAll",
            exclude_all_date = src.recruitment_excluded_all_protocols_date,
            exclude_all_reason = src.recruitment_excluded_all_protocols_reason
        FROM migration.tbl_recruitment AS src
        WHERE dest.subject_id = src.subject_rec_id;
    ELSE
        RAISE NOTICE 'tbl_recruitment in 15_subject_registry_migration.sql missing, skipped';
    END IF;
END
$$;
