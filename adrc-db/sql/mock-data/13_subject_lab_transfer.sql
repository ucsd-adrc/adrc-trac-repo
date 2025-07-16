INSERT INTO adrc.tbl_subject_lab_skin
(
    id,
    subject_id,
    protocol_id,
    test_date,
    adrc_visit,
    notes
)
SELECT
    src.id,
    src.subject_rec_id AS subject_id,
    src.protocol_rec_id AS protocol_id,
    src.datepwv AS test_date,
    src."ADRCvis"::INTEGER AS adrc_visit,
    src."Notes" AS notes
FROM transfer.tbl_subject_lab_pwv AS src;
SELECT SETVAL('adrc.tbl_subject_lab_skin_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_lab_skin));
