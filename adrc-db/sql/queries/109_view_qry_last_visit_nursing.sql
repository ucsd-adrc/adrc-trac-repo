CREATE OR REPLACE VIEW transfer.qry_last_visit_nursing AS (
    SELECT
        subject_id,
        MAX(v1.exam_date) AS edate
    FROM
        adrc.tbl_visits v1
    WHERE
        v1.exam_date IS NOT NULL
        AND v1.exam_date < NOW()
    GROUP BY
        v1.subject_id
);
