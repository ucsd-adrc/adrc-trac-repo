INSERT INTO adrc.tbl_score_bbl
(
    id,
    create_date,
    create_by,
    subject_id,
    yrinstudy,
    mmse_date,
    mmse,
    moca_date,
    moca,
    drs_date,
    drs,
    dx_date,
    dx,
    cdr_date,
    cdr_glob,
    neuro_date,
    neuro_dx
)

SELECT 
    visit_rec_id                        AS id,
    CURRENT_DATE                        AS create_date,
    COALESCE(create_by, '')             AS create_by,
    subject_rec_id                          AS subject_id,
    yrinstudy                           AS yrinstudy,
    "MMSEDate"                          AS mmse_date,
    "MMSE"                              AS mmse,
    "MOCADate"                          AS moca_date,
    "MOCA"                              AS moca,
    "DRSdate"                           AS drs_date,
    "DRS"                               AS drs,
    "DXdate"                            AS dx_date,
    "DX"                                AS dx,
    "CDRDate"                           AS cdr_date,
    "CDRGLOB"                           AS cdr_glob,
    "NEUROdate"                         AS neuro_date,
    "NEURODX"                           AS neuro_dx
FROM transfer.tbl_visits;

SELECT SETVAL('adrc.tbl_score_bbl_id_seq', (SELECT MAX(id) FROM adrc.tbl_score_bbl));