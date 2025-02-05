CREATE OR REPLACE VIEW adrc.qry_last_visit_neuro_data_2 AS (
    SELECT
        lnv.subject_id,
        lnv.most_recent_neurodate AS exam_date,
        visits.yr_in_study AS yrinstudy_neuro
    FROM
        (
            SELECT
                v1.subject_id,
                MAX(v1.neuro_date) AS most_recent_neurodate
            FROM
                adrc.tbl_visits v1
            WHERE
                v1.neuro_date IS NOT NULL
            GROUP BY
                v1.subject_id
        ) AS lnv
    JOIN
        adrc.tbl_visits visits
        ON
            lnv.subject_id = visits.subject_id
            AND lnv.most_recent_neurodate = visits.neuro_date
    ORDER BY
        visits.subject_id
);
