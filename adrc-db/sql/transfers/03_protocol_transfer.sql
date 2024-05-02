INSERT INTO adrc.tbl_protocol
(
    id,
    create_date,
    create_by,
    primary_investigator_id,
    secondary_investigator_id,
    status_combo,
    start_date,
    end_date,
    title,
    abbreviation
)
SELECT
    protocol_rec_id                     AS id,
    COALESCE(create_date, CURRENT_DATE) AS create_date,
    COALESCE(create_by, '')             AS create_by,
    primary_investigator_rec_id         AS primary_investigator_id,
    secondary_investigator_rec_id       AS secondary_investigator_id,
    B.enum                              AS status_combo,
    protocol_start_date                 AS start_date,
    protocol_end_date                   AS end_date,
    protocol_title                      AS title,
    protocol_abbreviation               AS abbreviation
FROM transfer.tbl_protocol AS A
LEFT JOIN adrc.combo_protocol_status AS B
ON A.protocol_status = B.id;


SELECT SETVAL('adrc.tbl_protocol_id_seq', (SELECT MAX(id) FROM adrc.tbl_protocol));