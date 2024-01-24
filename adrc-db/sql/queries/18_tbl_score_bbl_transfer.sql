insert into adrc.tbl_score_bbl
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

select 
    visit_rec_id                        as id,
    CURRENT_DATE                        as create_date,
    COALESCE(create_by, '')             as create_by,
    subject_rec_id                          as subject_id,
    yrinstudy                           as yrinstudy,
    "MMSEDate"                          as mmse_date,
    "MMSE"                              as mmse,
    "MOCADate"                          as moca_date,
    "MOCA"                              as moca,
    "DRSdate"                           as drs_date,
    "DRS"                               as drs,
    "DXdate"                            as dx_date,
    "DX"                                as dx,
    "CDRDate"                           as cdr_date,
    "CDRGLOB"                           as cdr_glob,
    "NEUROdate"                         as neuro_date,
    "NEURODX"                           as neuro_dx
from transfer.tbl_visits;

SELECT setval('adrc.tbl_score_bbl_id_seq', (SELECT MAX(id) FROM adrc.tbl_score_bbl));