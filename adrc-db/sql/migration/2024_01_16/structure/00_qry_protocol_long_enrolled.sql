CREATE OR REPLACE VIEW qry_protocol_long_enrolled AS
SELECT *
FROM tbl_subject_referred
WHERE 
    status = 'ENROLLED/CONSENTED'
    AND protocol_rec_num = 55;
