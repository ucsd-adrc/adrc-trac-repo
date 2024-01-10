INSERT INTO adrc.tbl_protocol
(
    id,
    create_date,
    create_by,
    status_id,
    start_date,
    end_date,
    title,
    abbreviation,
    description
)
SELECT
    protocol_rec_id                     AS id,
    COALESCE(create_date, CURRENT_DATE) AS create_date,
    COALESCE(create_by, '')             AS create_by,
    B.id                                AS status_id,
    protocol_start_date                 AS start_date,
    protocol_end_date                   AS end_date,
    protocol_title                      AS title,
    protocol_abbreviation               AS abbreviation,
    protocol_description                AS description
FROM transfer.tbl_protocol AS A
LEFT JOIN adrc.combo_protocol_status AS B 
    ON A.protocol_status = B.id;

SELECT setval('adrc.tbl_protocol_id_seq', (SELECT max(id) FROM adrc.tbl_protocol));