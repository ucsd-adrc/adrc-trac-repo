UPDATE adrc.tbl_subject AS dest
SET
    "death_autopsy_notes"
    = COALESCE(src."death_autopsy_notes", '') || ', ' || COALESCE(src."patient_type", '') || ', ' || COALESCE(src."mortuary_plans", '')
FROM adrc.tbl_subject AS src
WHERE dest.id = src.id;
