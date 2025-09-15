-- ===========================================================================
-- Test suite for MRI consent trigger when mri_contraindicat_metalhead == 'Yes'
-- ===========================================================================

DO $$
DECLARE
    got_value text;
BEGIN
    -- ID 34: Expect 'Yes'
    SELECT demographic_procedure_agree_consent_imaging_con INTO got_value FROM adrc.tbl_subject WHERE id = 34;
    IF got_value IS DISTINCT FROM 'Yes' THEN
        RAISE EXCEPTION 'Test failed for id %: got %, expected Yes', i, got_value;
    END IF;
    
    RAISE NOTICE 'MRI consent trigger - metalhead field - test passed.';
END $$;

-- ===========================================================================
-- Test suite for LP consent trigger
-- ===========================================================================

DO $$
DECLARE
    got_value text;
BEGIN
    -- ID 22: Expect 'No'
    SELECT demographic_procedure_agree_lumbar_puncture_con INTO got_value FROM adrc.tbl_subject WHERE id = 22;
    IF got_value IS DISTINCT FROM 'No' THEN
        RAISE EXCEPTION 'Test failed for id 22: got %, expected No', got_value;
    END IF;

    -- ID 23: Expect 'Yes'
    SELECT demographic_procedure_agree_lumbar_puncture_con INTO got_value FROM adrc.tbl_subject WHERE id = 23;
    IF got_value IS DISTINCT FROM 'Yes' THEN
        RAISE EXCEPTION 'Test failed for id 23 got %, expected Yes', got_value;
    END IF;

    -- IDs 24 to 28: Expect 'Maybe'
    FOR i IN 24..33 LOOP
        SELECT demographic_procedure_agree_lumbar_puncture_con INTO got_value FROM adrc.tbl_subject WHERE id = i;
        IF got_value IS DISTINCT FROM 'Maybe' THEN
            RAISE EXCEPTION 'Test failed for id %: got %, expected Maybe', i, got_value;
        END IF;
    END LOOP;
    
    RAISE NOTICE 'All LP consent trigger tests passed.';
END $$;

-- ===========================================================================
-- Test suite for LP consent note trigger
-- ===========================================================================

DO $$
DECLARE
    r RECORD;
BEGIN
    FOR r in
        SELECT
            id,
            demographic_procedure_agree_consent_lumbar_puncture_note
        FROM adrc.tbl_subject
        WHERE
            id > 21 AND
            id < 33 AND
            demographic_procedure_agree_consent_lumbar_puncture_note IS NULL
    LOOP
        RAISE EXCEPTION
            'Test failed for id %: got NULL, expected non-NULL demographic_procedure_agree_consent_lumbar_puncture_note',
            r.id;
    END LOOP;

    RAISE NOTICE 'All LP consent note trigger tests passed.';
END $$;
