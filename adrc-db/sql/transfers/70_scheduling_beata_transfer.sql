UPDATE adrc.tbl_subject AS dest
SET
    subject_status                                  = src.subject_status,
    subject_status_description                      = src.subject_status_description,
    ncrad_blood                                     = src."NCRAD_blood"
FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;
