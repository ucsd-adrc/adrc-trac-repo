CREATE OR REPLACE VIEW adrc.qry_subjects_contacts_list AS (
    SELECT
        a.adrc_long_id,
        c.*
    FROM adrc.tbl_subject_contacts_list AS a
    LEFT JOIN adrc.tbl_subject AS b
        ON a.adrc_long_id = b.adrc_long_id
    LEFT JOIN adrc.tbl_subject_contacts AS c
        ON b.id = c.subject_id
    WHERE c.contact_type = 'Subject' OR c.contact_type = 'Informant'
)
