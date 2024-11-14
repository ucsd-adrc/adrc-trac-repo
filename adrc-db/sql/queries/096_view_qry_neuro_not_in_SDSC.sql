CREATE OR REPLACE VIEW adrc.qry_neuro_not_entered_at_sdsc AS (
    SELECT
        b.adrc_long_id,
        b.id AS subject_id,
        a.yr_in_study,
        a.neuro_date,
        a.visit_md,
        a.neuro_dx
    FROM adrc.tbl_visits AS a
    LEFT JOIN adrc.tbl_subject AS b ON a.subject_id = b.id
    WHERE
        (
            ((b.adrc_long_id) IS NOT Null)
            AND ((a.neuro_date) IS NOT Null AND (a.neuro_date) < CURRENT_DATE AND (a.neuro_date) > '01/01/2020')
            AND ((a.neuro_dx) IS Null)
        )
)
