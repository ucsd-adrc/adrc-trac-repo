INSERT INTO adrc.tbl_recruitment_med_record
(
    id,
    create_date,
    create_by,
    subject_id,
    staff_id,
    request_date,
    response_date,
    request_note
)
SELECT
    recruitment_med_record_request_rec_id   AS id,
    COALESCE(create_date, CURRENT_DATE)     AS create_date,
    COALESCE(create_by, '')                 AS create_by,
    subject_rec_id                          AS subject_id,
    staff_rec_id                            AS staff_id,
    recruitment_med_record_request_date     AS request_date,
    recruitment_med_record_response_date    AS response_date,
    recruitment_med_record_request_note     AS request_note,
FROM transfer.tbl_recruitment_med_record_request
ORDER BY recruitment_med_record_request_rec_id;

SELECT SETVAL('adrc.tbl_recruitment_med_record_id_seq', (SELECT MAX(id) FROM adrc.tbl_recruitment_med_record));