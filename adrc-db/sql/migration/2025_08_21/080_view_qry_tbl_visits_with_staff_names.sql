CREATE OR REPLACE VIEW adrc.qry_tbl_visits_with_staff_names AS
SELECT
    adrc.tbl_visits.*,
    adrc.tbl_subject.adrc_long_id,
    adrc.tbl_subject.initials,
    adrc.tbl_staff.first_name AS nurse_first_name,

    CASE
        WHEN adrc.tbl_staff.first_name = 'Helen' THEN 'HMV'
        WHEN adrc.tbl_staff.first_name = 'Amanda' THEN 'A-R'
        WHEN adrc.tbl_staff.first_name = 'Allison' THEN 'A-H'
        WHEN adrc.tbl_staff.first_name = 'Tracy' THEN 'T-T'
        WHEN adrc.tbl_staff.first_name = 'Madel' THEN 'M-P'
        WHEN adrc.tbl_staff.first_name = 'Cecilia' THEN 'CGS'
        WHEN adrc.tbl_staff.first_name = 'Brandon' THEN 'B-P'

        WHEN adrc.tbl_staff.first_name = 'Bailey' THEN 'BLH'
        WHEN adrc.tbl_staff.first_name = 'Lillian' THEN 'LOP'
        WHEN adrc.tbl_staff.first_name = 'Cynthia' THEN 'C-A'
        WHEN adrc.tbl_staff.first_name = 'Ivonne' THEN 'I-V'
        WHEN adrc.tbl_staff.first_name = 'Jose' THEN 'J-S'
        WHEN adrc.tbl_staff.first_name = 'Kristen' THEN 'KJS'
        WHEN adrc.tbl_staff.first_name = 'Chi' THEN 'CSK'

        WHEN adrc.tbl_staff.first_name = 'Beverly' THEN 'BCK' ELSE 'UNK'
    END AS nurse_initials,

    CASE
        WHEN adrc.tbl_staff.first_name = 'Helen' THEN '139'
        WHEN adrc.tbl_staff.first_name = 'Amanda' THEN '154'
        WHEN adrc.tbl_staff.first_name = 'Allison' THEN '172'
        WHEN adrc.tbl_staff.first_name = 'Tracy' THEN '148'
        WHEN adrc.tbl_staff.first_name = 'Madel' THEN '169'
        WHEN adrc.tbl_staff.first_name = 'Cecilia' THEN '157'
        WHEN adrc.tbl_staff.first_name = 'Brandon' THEN '158'

        WHEN adrc.tbl_staff.first_name = 'Lillian' THEN '153'
        WHEN adrc.tbl_staff.first_name = 'Bailey' THEN '160'
        WHEN adrc.tbl_staff.first_name = 'Jose' THEN '161'
        WHEN adrc.tbl_staff.first_name = 'Cynthia' THEN '162'
        WHEN adrc.tbl_staff.first_name = 'Ivonne' THEN '170'
        WHEN adrc.tbl_staff.first_name = 'Kristen' THEN '164'
        WHEN adrc.tbl_staff.first_name = 'Chi' THEN '081'

        WHEN adrc.tbl_staff.first_name = 'Beverly' THEN '176' ELSE 'UNK'
    END AS nurse_id,

    tbl_staff_1.first_name || ' ' || tbl_staff_1.last_name AS md_full_name,
    tbl_staff_2.first_name AS psychometrist_first_name

FROM (((
    adrc.tbl_visits
    LEFT JOIN adrc.tbl_staff ON adrc.tbl_visits.visit_coordinator = adrc.tbl_staff.id
)
LEFT JOIN adrc.tbl_staff AS tbl_staff_1 ON adrc.tbl_visits.visit_md = tbl_staff_1.id)
LEFT JOIN adrc.tbl_staff AS tbl_staff_2 ON adrc.tbl_visits.visit_psychometrist = tbl_staff_2.id)
LEFT JOIN adrc.tbl_subject ON adrc.tbl_visits.subject_id = adrc.tbl_subject.id
ORDER BY tbl_visits.id;
