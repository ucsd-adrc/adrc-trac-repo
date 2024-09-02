CREATE OR REPLACE VIEW adrc.qry_subjects_contacts_list AS (
    SELECT
        A.adrc_long_id,
        A.id,
        B.*
    FROM adrc.tbl_subject AS A
    LEFT JOIN adrc.tbl_subject_contacts AS B 
    ON A.id = B.subject_id
    WHERE B.contact_type = 'Subject' OR B.contact_type = 'Informant'
)