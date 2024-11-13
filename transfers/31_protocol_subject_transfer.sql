UPDATE adrc.tbl_subject AS dest
SET
    last_dx = src."LstDX"
FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;

SELECT SETVAL('adrc.tbl_subject_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject));

UPDATE adrc.tbl_subject_screen AS dest
SET
    contact_dx = src.contact_dx
FROM transfer.tbl_subject_screen AS src
WHERE dest.subject_id = src.subject_rec_id;

SELECT SETVAL('adrc.tbl_subject_screen_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_screen));
