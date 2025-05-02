-- ===========================================================================
-- Test suite for MRI consent trigger
-- ===========================================================================

DO $$
DECLARE
    got_value text;
BEGIN
    -- ID 1: Expect 'No'
    SELECT demographic_procedure_agree_consent_imaging_con INTO got_value FROM adrc.tbl_subject WHERE id = 1;
    IF got_value IS DISTINCT FROM 'No' THEN
        RAISE EXCEPTION 'Test failed for id 1: got %, expected No', got_value;
    END IF;

    -- IDs 2 to 3: Expect 'Yes'
    FOR i IN 2..3 LOOP
        SELECT demographic_procedure_agree_consent_imaging_con INTO got_value FROM adrc.tbl_subject WHERE id = i;
        IF got_value IS DISTINCT FROM 'Yes' THEN
            RAISE EXCEPTION 'Test failed for id %: got %, expected Yes', i, got_value;
        END IF;
    END LOOP;

    -- IDs 4 to 21: Expect 'Maybe'
    FOR i IN 4..21 LOOP
        SELECT demographic_procedure_agree_consent_imaging_con INTO got_value FROM adrc.tbl_subject WHERE id = i;
        IF got_value IS DISTINCT FROM 'Maybe' THEN
            RAISE EXCEPTION 'Test failed for id %: got %, expected Maybe', i, got_value;
        END IF;
    END LOOP;
    
    RAISE NOTICE 'All MRI consent trigger tests passed.';
END $$;

-- ===========================================================================
-- Test suite for MRI consent note trigger
-- ===========================================================================

DO $$
DECLARE
    r RECORD;
BEGIN
    FOR r in
        SELECT
            id,
            demographic_procedure_agree_consent_imaging_note
        FROM adrc.tbl_subject
        WHERE
            id > 1 AND
            id < 22 AND
            demographic_procedure_agree_consent_imaging_note IS NULL
    LOOP
        RAISE EXCEPTION
            'Test failed for id %: got NULL, expected non-NULL demographic_procedure_agree_consent_imaging_note',
            r.id;
    END LOOP;

    RAISE NOTICE 'All MRI consent note trigger tests passed.';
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
        RAISE EXCEPTION 'Test failed for id 1: got %, expected No', got_value;
    END IF;

    -- ID 23: Expect 'Yes'
    SELECT demographic_procedure_agree_lumbar_puncture_con INTO got_value FROM adrc.tbl_subject WHERE id = 23;
    IF got_value IS DISTINCT FROM 'Yes' THEN
        RAISE EXCEPTION 'Test failed for id 23 got %, expected Yes', got_value;
    END IF;

    -- IDs 24 to 28: Expect 'Maybe'
    FOR i IN 24..28 LOOP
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
            id < 29 AND
            demographic_procedure_agree_consent_lumbar_puncture_note IS NULL
    LOOP
        RAISE EXCEPTION
            'Test failed for id %: got NULL, expected non-NULL demographic_procedure_agree_consent_lumbar_puncture_note',
            r.id;
    END LOOP;

    RAISE NOTICE 'All LP consent note trigger tests passed.';
END $$;

-- ===========================================================================
-- Test suite for PET consent trigger
-- ===========================================================================

DO $$
DECLARE
    got_value text;
BEGIN
    -- ID 29: Expect 'No'
    SELECT demographic_procedure_agree_consent_PET_imaging_con INTO got_value FROM adrc.tbl_subject WHERE id = 29;
    IF got_value IS DISTINCT FROM 'No' THEN
        RAISE EXCEPTION 'Test failed for id 1: got %, expected No', got_value;
    END IF;

    -- IDs 30 to 31: Expect 'Maybe'
    FOR i IN 30..31 LOOP
        SELECT demographic_procedure_agree_consent_PET_imaging_con INTO got_value FROM adrc.tbl_subject WHERE id = i;
        IF got_value IS DISTINCT FROM 'Maybe' THEN
            RAISE EXCEPTION 'Test failed for id %: got %, expected Maybe', i, got_value;
        END IF;
    END LOOP;
    
    RAISE NOTICE 'All PET consent trigger tests passed.';
END $$;

-- ===========================================================================
-- Test suite for PET consent note trigger
-- ===========================================================================

DO $$
DECLARE
    r RECORD;
BEGIN
    FOR r in
        SELECT
            id,
            demographic_procedure_agree_consent_pet_note
        FROM adrc.tbl_subject
        WHERE
            id > 21 AND
            id < 29 AND
            demographic_procedure_agree_consent_pet_note IS NULL
    LOOP
        RAISE EXCEPTION
            'Test failed for id %: got NULL, expected non-NULL demographic_procedure_agree_consent_pet_note',
            r.id;
    END LOOP;

    RAISE NOTICE 'All PET consent note trigger tests passed.';
END $$;
