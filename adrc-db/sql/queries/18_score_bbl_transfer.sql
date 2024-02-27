update adrc.tbl_visits as dest
SET
    yr_in_study                         = src.yrinstudy,
    mmse_date                           = src."MMSEDate",
    mmse                                = src."MMSE",
    moca_date                           = src."MOCADate",
    moca                                = src."MOCA",
    drs_date                            = src."DRSdate",
    drs                                 = src."DRS",
    dx_date                             = src."DXdate",
    dx                                  = src."DX",
    cdr_date                            = src."CDRDate",
    cdr_glob                            = src."CDRGLOB",
    neuro_date                          = src."NEUROdate",
    neuro_dx                            = src."NEURODX"
FROM transfer.tbl_visits as src
where dest.id = src.visit_rec_id;

UPDATE adrc.tbl_visits AS dest2
SET 
  dest2.visit_date = src2.contact_diagnosis_date
FROM transfer.tbl_subject_screen AS src2
WHERE dest2.subject_id = src2.subject_rec_id

SELECT SETVAL('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));