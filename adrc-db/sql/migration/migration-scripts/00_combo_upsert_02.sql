DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_xfer_direction')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_xfer_direction')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_salutation')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_salutation')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_source_protocol')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_source_protocol')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_clinical_impression_options_memory_screening')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_clinical_impression_options_memory_screening')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_clinical_impression_options')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_clinical_impression_options')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_tau_pet_tracers')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_tau_pet_tracers')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_amyloid_pet_tracers')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_amyloid_pet_tracers')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_education_level')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_education_level')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_communications_log_regarding')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_communications_log_regarding')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_communications_log_outcome_email')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_communications_log_outcome_email')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_communications_log_outcome_phone')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_communications_log_outcome_phone')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_communications_log_outcome_other')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_communications_log_outcome_other')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_communications_log_spoke_to')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_communications_log_spoke_to')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_communications_log_type_of_contact_email')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_communications_log_type_of_contact_email')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_communications_log_type_of_contact_phone')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_communications_log_type_of_contact_phone')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_communications_log_type_of_contact_other')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_communications_log_type_of_contact_other')) THEN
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
    END IF;
END
$$;
