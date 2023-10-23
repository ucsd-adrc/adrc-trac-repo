INSERT INTO adrc.tbl_recruitment_med_record
SELECT
    recruitment_med_record_request_rec_id   AS id,
    COALESCE(create_date, CURRENT_DATE)     AS create_date,
    COALESCE(create_by, "")                 AS create_by,
    subject_rec_id                          AS subject_id,
    staff_rec_id                            AS staff_id,
    recruitment_med_record_request_date     AS request_date,
    recruitment_med_record_response_date    AS response_date,
    recruitment_med_record_request_note     AS request_note,
    recruitment_med_record_request_sent     AS request_sent
FROM transfers.tbl_recruitment_med_record_request
ORDER BY recruitment_med_record_request_rec_id;