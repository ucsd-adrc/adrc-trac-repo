-- general_info section
ALTER TABLE adrc.tbl_protocol ADD COLUMN description                    TEXT;
ALTER TABLE adrc.tbl_protocol ADD COLUMN funding_src_id                 INTEGER
    REFERENCES adrc.combo_funding_src
        ON UPDATE CASCADE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN funding_start_date                 DATE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN funding_end_date                   DATE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN grant_key                          VARCHAR(255);
ALTER TABLE adrc.tbl_protocol ADD COLUMN "ucsd_IRB_key"                     VARCHAR(255);
ALTER TABLE adrc.tbl_protocol ADD COLUMN "ucsd_IRB_initial_approval_date"   DATE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN "ucsd_IRB_current_approval_date"   DATE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN "ucsd_IRB_expire_date"             DATE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN enrollment_start_date              DATE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN enrollment_end_date                DATE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN assigned_subjects_count            INTEGER;

-- subject_type section
ALTER TABLE adrc.tbl_protocol ADD COLUMN adrc_enroll_is_necessary    BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_normal           BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_mci              BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_ad               BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_dlb              BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_pdd              BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_ftd              BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_pdmci            BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_psp              BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_dx_cbd              BOOLEAN;

ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_age_min             INTEGER;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_age_max             INTEGER;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_moca_min            INTEGER;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_moca_max            INTEGER;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_mmse_min            INTEGER;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_mmse_max            INTEGER;

ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_lang_english        BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_lang_spanish        BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN subject_lang_bilingual      BOOLEAN;

-- study_procedure section
ALTER TABLE adrc.tbl_protocol ADD COLUMN scanner_type_id             INTEGER
    REFERENCES adrc.combo_scanner_type
        ON UPDATE CASCADE;
ALTER TABLE adrc.tbl_protocol ADD COLUMN scanner_location            VARCHAR(255);
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_blood_work          BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_mri                 BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_neuropsych_testing  BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_lumbar_puncture     BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_pet_tau             BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_pet_amyloid         BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_skin_biopsy         BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_brain_autopsy       BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_other               BOOLEAN;
ALTER TABLE adrc.tbl_protocol ADD COLUMN require_other_note          VARCHAR(255);