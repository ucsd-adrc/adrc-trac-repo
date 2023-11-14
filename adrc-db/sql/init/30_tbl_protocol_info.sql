create table adrc.tbl_protocol_info (
    -- general_info section
    primary_investigator_id        integer
        references adrc.tbl_staff
            on update cascade,
    secondary_investigator_id      integer
        references adrc.tbl_staff
            on update cascade,
    funding_src_id                 integer
        references adrc.combo_funding_src
            on update cascade,
    funding_start_date             date,
    funding_end_date               date,
    grant_key                      varchar(255),
    ucsd_irb_key                   varchar(255),
    ucsd_irb_initial_approval_date date,
    ucsd_irb_current_approval_date date,
    ucsd_irb_expire_date           date,
    enrollment_start_date          date,
    enrollment_end_date            date,
    assigned_subjects_count        integer,

    -- subject_type section
    adrc_enroll_is_necessary    boolean,
    subject_dx_normal           boolean,
    subject_dx_mci              boolean,
    subject_dx_ad               boolean,
    subject_dx_dlb              boolean,
    subject_dx_pdd              boolean,
    subject_dx_ftd              boolean,
    subject_dx_pdmci            boolean,
    subject_dx_psp              boolean,
    subject_dx_cbd              boolean,

    subject_age_min             integer,
    subject_age_max             integer,
    subject_moca_min            integer,
    subject_moca_max            integer,
    subject_mmse_min            integer,
    subject_mmse_max            integer,

    subject_lang_english        boolean,
    subject_lang_spanish        boolean,
    subject_lang_bilingual      boolean,

    -- study_procedure section
    scanner_type_id             integer
        references adrc.combo_scanner_type
            on update cascade,
    scanner_location            varchar(255),
    require_blood_work          boolean,
    require_mri                 boolean,
    require_neuropsych_testing  boolean,
    require_lumbar_puncture     boolean,
    require_pet_tau             boolean,
    require_pet_amyloid         boolean,
    require_skin_biopsy         boolean,
    require_brain_autopsy       boolean,
    require_other               boolean,
    require_other_note          varchar(255)
);

alter table adrc.tbl_protocol_info
    owner to "adrc-admin";