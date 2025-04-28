UPDATE adrc.tbl_recruitment AS src
SET
    referral_source_combo = recruitment_referral_source
FROM migration.tbl_recruitment AS a
WHERE src.subject_id = a.subject_rec_id;

ALTER TABLE adrc.tbl_recruitment
ADD COLUMN new_form_field VARCHAR(255);