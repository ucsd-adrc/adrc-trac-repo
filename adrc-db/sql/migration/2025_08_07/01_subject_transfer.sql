CREATE SEQUENCE adrc.seq_down_syndrome_adrc_long_id;
SELECT SETVAL(
    'adrc.seq_down_syndrome_adrc_long_id',
    (SELECT MAX(adrc_long_id) FROM adrc.tbl_subject WHERE adrc_long_id BETWEEN 20000 AND 29999)
);
