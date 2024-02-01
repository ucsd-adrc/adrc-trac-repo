ALTER TABLE adrc.tbl_protocol
-- general_info section
ADD COLUMN description                    TEXT,
ADD COLUMN funding_src_id                 INTEGER
    REFERENCES adrc.combo_funding_src
        ON UPDATE CASCADE,
ADD COLUMN funding_start_date                 DATE,
ADD COLUMN funding_end_date                   DATE,
ADD COLUMN grant_key                          VARCHAR(255),
ADD COLUMN "ucsd_IRB_key"                     VARCHAR(255),
ADD COLUMN "ucsd_IRB_initial_approval_date"   DATE,
ADD COLUMN "ucsd_IRB_current_approval_date"   DATE,
ADD COLUMN "ucsd_IRB_expire_date"             DATE,
ADD COLUMN enrollment_start_date              DATE,
ADD COLUMN enrollment_end_date                DATE,
ADD COLUMN assigned_subjects_count            INTEGER,

-- subject_type section
ADD COLUMN adrc_enroll_is_necessary    BOOLEAN,
ADD COLUMN subject_dx_normal           BOOLEAN,
ADD COLUMN subject_dx_mci              BOOLEAN,
ADD COLUMN subject_dx_ad               BOOLEAN,
ADD COLUMN subject_dx_dlb              BOOLEAN,
ADD COLUMN subject_dx_pdd              BOOLEAN,
ADD COLUMN subject_dx_ftd              BOOLEAN,
ADD COLUMN subject_dx_pdmci            BOOLEAN,
ADD COLUMN subject_dx_psp              BOOLEAN,
ADD COLUMN subject_dx_cbd              BOOLEAN,

ADD COLUMN subject_age_min             INTEGER,
ADD COLUMN subject_age_max             INTEGER,
ADD COLUMN subject_moca_min            INTEGER,
ADD COLUMN subject_moca_max            INTEGER,
ADD COLUMN subject_mmse_min            INTEGER,
ADD COLUMN subject_mmse_max            INTEGER,

ADD COLUMN subject_lang_english        BOOLEAN,
ADD COLUMN subject_lang_spanish        BOOLEAN,
ADD COLUMN subject_lang_bilingual      BOOLEAN,

-- study_procedure section
ADD COLUMN scanner_type_id             INTEGER
    REFERENCES adrc.combo_scanner_type
        ON UPDATE CASCADE,
ADD COLUMN scanner_location            VARCHAR(255),
ADD COLUMN require_blood_work          BOOLEAN,
ADD COLUMN require_mri                 BOOLEAN,
ADD COLUMN require_neuropsych_testing  BOOLEAN,
ADD COLUMN require_lumbar_puncture     BOOLEAN,
ADD COLUMN require_pet_tau             BOOLEAN,
ADD COLUMN require_pet_amyloid         BOOLEAN,
ADD COLUMN require_skin_biopsy         BOOLEAN,
ADD COLUMN require_brain_autopsy       BOOLEAN,
ADD COLUMN require_other               BOOLEAN,
ADD COLUMN require_other_note          VARCHAR(255);