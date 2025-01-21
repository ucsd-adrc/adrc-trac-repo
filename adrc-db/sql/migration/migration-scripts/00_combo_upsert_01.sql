DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_demographic_country_origin')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_demographic_country_origin')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_demographic_language')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_demographic_language')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_subject_contact_type')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_subject_contact_type')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_demographic_language_degree')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_demographic_language_degree')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_subject_contact_relationship')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_subject_contact_relationship')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_subject_contact_facility_type')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_subject_contact_facility_type')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no_na')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no_na')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_feedback_letter_sent')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_feedback_letter_sent')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no_maybe')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no_maybe')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_subject_consent_version')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_subject_consent_version')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no_not_recommended')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no_not_recommended')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no_unknown_na')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no_unknown_na')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_agree_outside_contact')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_agree_outside_contact')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_unknown')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_unknown')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no_empty')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no_empty')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_staff_type')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_staff_type')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_usps_state_abbrev')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_usps_state_abbrev')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_staff_location')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_staff_location')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_accepted_rejected')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_accepted_rejected')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_coordinator_location')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_coordinator_location')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_md_location')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_md_location')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_psych_location')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_psych_location')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_xfer_center')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_xfer_center')) THEN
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
    END IF;
END
$$;
