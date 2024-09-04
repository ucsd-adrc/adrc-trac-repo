CREATE OR REPLACE VIEW adrc.qry_subjects_contacts_list AS (
    SELECT
        A.adrc_long_id,
        C.*
    FROM adrc.tbl_subject_contacts_list AS A
	LEFT JOIN adrc.tbl_subject AS B
	ON A.adrc_long_id = B.adrc_long_id
    LEFT JOIN adrc.tbl_subject_contacts AS C 
    ON B.id = C.subject_id
    WHERE C.contact_type = 'Subject' OR C.contact_type = 'Informant'
)