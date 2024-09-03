INSERT INTO adrc.tbl_subject_contacts_list
(
    id,
    adrc_long_id
)
SELECT
    "ID"                                    AS id,
    "REGTRYID"                              AS adrc_long_id
FROM transfer.tbl_subject_contacts_list;

SELECT SETVAL('adrc.tbl_subject_contacts_list_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts_list));