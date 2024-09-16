INSERT INTO adrc.tbl_medical_record
(
    organization,
    mr_tel,
    mr_fax
)
SELECT
    staff_organization AS organization,
    mr_tel,
    mr_fax
FROM transfer.tbl_medical_record;
