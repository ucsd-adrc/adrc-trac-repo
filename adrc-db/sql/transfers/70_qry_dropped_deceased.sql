
UPDATE adrc.tbl_subject AS dest
SET
    drop_mo = src."DropMo"::INT,
    drop_yr = src."DropYr"::INT,
    in_uds = src."InUds",
    m1_done = src."M1_done"
FROM transfer.tbl_subject AS src
WHERE dest.id = src.subject_rec_id;
