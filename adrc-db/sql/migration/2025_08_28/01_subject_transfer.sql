CREATE SEQUENCE adrc.seq_autopsy_contact_adrc_long_id;
SELECT SETVAL(
    'adrc.seq_autopsy_only_adrc_long_id',
    (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 9000 AND 9999)
);
