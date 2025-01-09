DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFROMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_facilitating_program')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_facilitating_program')) THEN
        MERGE INTO adrc.combo_facilitating_program t
        USING migration.combo_facilitating_program s
            ON s.id = t.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                enum = s.enum
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    enum
                )
            VALUES
            (
                s.id,
                s.enum
            );
    END IF;
END
$$;

MERGE INTO adrc.combo_funding_src t
USING migration.combo_funding_src s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_protocol_status t
USING migration.combo_protocol_status s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_tbl_protocol t
USING migration.combo_tbl_protocol s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_referral_src t
USING migration.combo_referral_src s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_referred_status t
USING migration.combo_referred_status s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_scanner_type t
USING migration.combo_scanner_type s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_scanner_location t
USING migration.combo_scanner_location s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_scanner_availability t
USING migration.combo_scanner_availability s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_pet_yes_no t
USING migration.combo_pet_yes_no s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_pet_image_type t
USING migration.combo_pet_image_type s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_subject_language t
USING migration.combo_subject_language s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_dx t
USING migration.combo_dx s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.tbl_combodx_source t
USING migration.tbl_combodx_source s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_subject_screen_category t
USING migration.combo_subject_screen_category s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no_med_hx t
USING migration.combo_yes_no_med_hx s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_demographic_sex_at_birth t
USING migration.combo_demographic_sex_at_birth s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_demographic_gender t
USING migration.combo_demographic_gender s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_demographic_marital_status t
USING migration.combo_demographic_marital_status s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_demographic_handedness t
USING migration.combo_demographic_handedness s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no_unknown t
USING migration.combo_yes_no_unknown s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_demographic_race t
USING migration.combo_demographic_race s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no_decline t
USING migration.combo_yes_no_decline s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_demographic_country_origin t
USING migration.combo_demographic_country_origin s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_demographic_language t
USING migration.combo_demographic_language s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_subject_contact_type t
USING migration.combo_subject_contact_type s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_demographic_language_degree t
USING migration.combo_demographic_language_degree s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_subject_contact_relationship t
USING migration.combo_subject_contact_relationship s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_subject_contact_facility_type t
USING migration.combo_subject_contact_facility_type s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no t
USING migration.combo_yes_no s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no_na t
USING migration.combo_yes_no_na s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_feedback_letter_sent t
USING migration.combo_feedback_letter_sent s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no_maybe t
USING migration.combo_yes_no_maybe s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_subject_consent_version t
USING migration.combo_subject_consent_version s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no_not_recommended t
USING migration.combo_yes_no_not_recommended s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no_unknown_na t
USING migration.combo_yes_no_unknown_na s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_agree_outside_contact t
USING migration.combo_agree_outside_contact s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_unknown t
USING migration.combo_yes_unknown s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_yes_no_empty t
USING migration.combo_yes_no_empty s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_staff_type t
USING migration.combo_staff_type s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_usps_state_abbrev t
USING migration.combo_usps_state_abbrev s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        state = s.state
        abbrev = s.abbrev
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            state,
            abbrev
        )
    VALUES
    (
        s.id,
        s.state,
        s.abbrev
    );

MERGE INTO adrc.combo_staff_location t
USING migration.combo_staff_location s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        suite = s.suite,
        room = s.room,
        description = s.description,
        sort_order = s.sort_order
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            suite,
            room,
            description,
            sort_order
        )
    VALUES
    (
        s.id,
        s.suite,
        s.room,
        s.description,
        s.sort_order
    );

MERGE INTO adrc.combo_accepted_rejected t
USING migration.combo_accepted_rejected s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_coordinator_location t
USING migration.combo_coordinator_location s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_md_location t
USING migration.combo_md_location s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_psych_location t
USING migration.combo_psych_location s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_xfer_center t
USING migration.combo_xfer_center s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_xfer_direction t
USING migration.combo_xfer_direction s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_salutation t
USING migration.combo_salutation s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_source_protocol t
USING migration.combo_source_protocol s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_clinical_impression_options_memory_screening t
USING migration.combo_clinical_impression_options_memory_screening s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_clinical_impression_options t
USING migration.combo_clinical_impression_options s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_tau_pet_tracers t
USING migration.combo_tau_pet_tracers s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_amyloid_pet_tracers t
USING migration.combo_amyloid_pet_tracers s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_education_level t
USING migration.combo_education_level s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_communications_log_regarding t
USING migration.combo_communications_log_regarding s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_communications_log_outcome_email t
USING migration.combo_communications_log_outcome_email s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_communications_log_outcome_phone t
USING migration.combo_communications_log_outcome_phone s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_communications_log_outcome_other t
USING migration.combo_communications_log_outcome_other s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_communications_log_spoke_to t
USING migration.combo_communications_log_spoke_to s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_communications_log_type_of_contact_email t
USING migration.combo_communications_log_type_of_contact_email s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_communications_log_type_of_contact_phone t
USING migration.combo_communications_log_type_of_contact_phone s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );

MERGE INTO adrc.combo_communications_log_type_of_contact_other t
USING migration.combo_communications_log_type_of_contact_other s
    ON s.id = t.id
WHEN MATCHED THEN
    UPDATE SET
        id = s.id,
        enum = s.enum
WHEN NOT MATCHED THEN
    INSERT
        (
            id,
            enum
        )
    VALUES
    (
        s.id,
        s.enum
    );
