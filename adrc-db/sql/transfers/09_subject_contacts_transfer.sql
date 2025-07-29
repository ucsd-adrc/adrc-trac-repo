INSERT INTO adrc.tbl_subject_contacts
(
    id
)
SELECT
    newcontactinfo_rec_id AS id
FROM transfer.tbl_subject_contacts
ON CONFLICT (id) DO NOTHING;

SELECT SETVAL('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));
