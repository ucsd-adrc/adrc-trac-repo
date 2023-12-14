-- general_info section
alter table adrc.tbl_protocol add column primary_investigator_id        integer
    references adrc.tbl_staff
        on update cascade;
alter table adrc.tbl_protocol add column secondary_investigator_id      integer
    references adrc.tbl_staff
        on update cascade;
alter table adrc.tbl_protocol add column funding_src_id                 integer
    references adrc.combo_funding_src
        on update cascade;
alter table adrc.tbl_protocol add column funding_start_date             date;
alter table adrc.tbl_protocol add column funding_end_date               date;
alter table adrc.tbl_protocol add column grant_key                      varchar(255);
alter table adrc.tbl_protocol add column ucsd_irb_key                   varchar(255);
alter table adrc.tbl_protocol add column ucsd_irb_initial_approval_date date;
alter table adrc.tbl_protocol add column ucsd_irb_current_approval_date date;
alter table adrc.tbl_protocol add column ucsd_irb_expire_date           date;
alter table adrc.tbl_protocol add column enrollment_start_date          date;
alter table adrc.tbl_protocol add column enrollment_end_date            date;
alter table adrc.tbl_protocol add column assigned_subjects_count        integer;

-- subject_type section
alter table adrc.tbl_protocol add column adrc_enroll_is_necessary    boolean;
alter table adrc.tbl_protocol add column subject_dx_normal           boolean;
alter table adrc.tbl_protocol add column subject_dx_mci              boolean;
alter table adrc.tbl_protocol add column subject_dx_ad               boolean;
alter table adrc.tbl_protocol add column subject_dx_dlb              boolean;
alter table adrc.tbl_protocol add column subject_dx_pdd              boolean;
alter table adrc.tbl_protocol add column subject_dx_ftd              boolean;
alter table adrc.tbl_protocol add column subject_dx_pdmci            boolean;
alter table adrc.tbl_protocol add column subject_dx_psp              boolean;
alter table adrc.tbl_protocol add column subject_dx_cbd              boolean;

alter table adrc.tbl_protocol add column subject_age_min             integer;
alter table adrc.tbl_protocol add column subject_age_max             integer;
alter table adrc.tbl_protocol add column subject_moca_min            integer;
alter table adrc.tbl_protocol add column subject_moca_max            integer;
alter table adrc.tbl_protocol add column subject_mmse_min            integer;
alter table adrc.tbl_protocol add column subject_mmse_max            integer;

alter table adrc.tbl_protocol add column subject_lang_english        boolean;
alter table adrc.tbl_protocol add column subject_lang_spanish        boolean;
alter table adrc.tbl_protocol add column subject_lang_bilingual      boolean;

-- study_procedure section
alter table adrc.tbl_protocol add column scanner_type_id             integer
    references adrc.combo_scanner_type
        on update cascade;
alter table adrc.tbl_protocol add column scanner_location            varchar(255);
alter table adrc.tbl_protocol add column require_blood_work          boolean;
alter table adrc.tbl_protocol add column require_mri                 boolean;
alter table adrc.tbl_protocol add column require_neuropsych_testing  boolean;
alter table adrc.tbl_protocol add column require_lumbar_puncture     boolean;
alter table adrc.tbl_protocol add column require_pet_tau             boolean;
alter table adrc.tbl_protocol add column require_pet_amyloid         boolean;
alter table adrc.tbl_protocol add column require_skin_biopsy         boolean;
alter table adrc.tbl_protocol add column require_brain_autopsy       boolean;
alter table adrc.tbl_protocol add column require_other               boolean;
alter table adrc.tbl_protocol add column require_other_note          varchar(255);