INSERT INTO adrc.tbl_subject_contacts
(
    subject_id
)
SELECT
    subject_rec_id                          AS subject_id
FROM transfer.tbl_subject_contacts;

SELECT SETVAL('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));