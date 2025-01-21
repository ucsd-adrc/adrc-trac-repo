DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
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

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_funding_src')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_funding_src')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_protocol_status')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_protocol_status')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_tbl_protocol')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_tbl_protocol')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_referral_src')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_referral_src')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_referred_status')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_referred_status')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_scanner_type')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_scanner_type')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_scanner_location')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_scanner_location')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_scanner_availability')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_scanner_availability')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_pet_yes_no')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_pet_yes_no')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_pet_image_type')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_pet_image_type')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_subject_language')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_subject_language')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_dx')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_dx')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_combodx_source')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_combodx_source')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_subject_screen_category')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_subject_screen_category')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no_med_hx')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no_med_hx')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_demographic_sex_at_birth')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_demographic_sex_at_birth')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_demographic_gender')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_demographic_gender')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_demographic_marital_status')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_demographic_marital_status')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_demographic_handedness')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_demographic_handedness')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no_unknown')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no_unknown')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_demographic_race')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_demographic_race')) THEN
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
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'combo_yes_no_decline')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'combo_yes_no_decline')) THEN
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
    END IF;
END
$$;
