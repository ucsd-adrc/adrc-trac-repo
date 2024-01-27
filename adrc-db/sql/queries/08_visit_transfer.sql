INSERT INTO adrc.tbl_visits
(
    id,
    create_date,
    create_by,
    subject_id
)
SELECT
    visit_rec_id                                AS id,
    COALESCE(create_date, CURRENT_DATE)         AS create_date,
    COALESCE(create_by, '')                     AS create_by,
    subject_rec_id                              AS subject_id
FROM transfer.tbl_visits;

SELECT SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));