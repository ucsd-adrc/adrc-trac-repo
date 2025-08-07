UPDATE adrc.tbl_subject AS dest
SET
    demographic_race =
    CASE
        WHEN (src.subject_demographic_race = 'Other') THEN ARRAY_APPEND(demographic_race, src.subject_demographic_race_additional)
        WHEN (src.subject_demographic_race = 'Hispanic') THEN ARRAY_APPEND(demographic_race, 'Hispanic or Latino')
        ELSE ARRAY_APPEND(demographic_race, src.subject_demographic_race)
    END
FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;

-- separate column to revert trigger changes
UPDATE adrc.tbl_subject AS dest
SET
    hispanic = subject_demographic_hispanic
FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;

SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));
