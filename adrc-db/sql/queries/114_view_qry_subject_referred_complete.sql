CREATE OR REPLACE VIEW adrc.qry_subject_referred_complete AS
WITH filtered AS (
    SELECT
        sr.*
    FROM adrc.tbl_subject_referred sr
    WHERE
        sr.protocol_id <> 55
        AND (
            sr.subject_referred_status_combo = 'Completed'
            OR sr.subject_referred_status_date = 'Enrolled'
        )
)

SELECT DISTINCT ON (filtered.subject_id)
    filtered.subject_id,
    'DoneAstudy' AS done_as_study,
    filtered.subject_referred_status_date,
    filtered.protocol_id
FROM filtered
ORDER BY
    filtered.subject_id,
    filtered.subject_rec_id DESC,
    filtered.subject_referred_status_date DESC;
