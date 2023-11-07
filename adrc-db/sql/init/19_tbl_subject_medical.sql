create table adrc.tbl_subject_medical
(
    id                                                          serial
        primary key,
    create_date                                                 timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                                                   varchar(255)             default ''::character varying,
    ms_stroke                                                   integer
        constraint tbl_subject_medical_ms_stroke_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_stroke_memo                                              varchar(255),
    ms_cancer                                                   integer
        constraint tbl_subject_medical_ms_cancer_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_cancer_memo                                              varchar(255),
    ms_diabetes_insulinDep                                      integer
        constraint tbl_subject_medical_ms_diabetes_insulinDep_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_HeadTraum_wloss                                          integer
        constraint tbl_subject_medical_ms_HeadTraum_wloss_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_trauma_comment                                           varchar(255),
    ms_psychiatric_dx                                           integer
        constraint tbl_subject_medical_ms_psychiatric_dx_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_psychiatric_dx_memo                                      varchar(255),
    ms_dementia_dx                                              integer
        constraint tbl_subject_medical_ms_dementia_dx_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_dementia_dx_memo                                         varchar(255),
    ms_mci_dx                                                   integer
        constraint tbl_subject_medical_ms_mci_dx_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_mci_dx_memo                                              varchar(255),
    procedure_agree_lumbar_puncture_con                         integer
        constraint tbl_subject_medical_procedure_agree_lumbar_puncture_con_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    procedure_agree_consent_lumbar_puncture_note                text,
    procedure_agree_consent_imaging_con                         integer
        constraint tbl_subject_medical_procedure_agree_consent_imaging_con_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    procedure_agree_consent_imaging_note                        text,
    AD_disease_modifying                                        integer
        constraint tbl_subject_medical_AD_disease_modifying_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    AD_disease_modifying_memo                                   varchar(255),
    AD_symptomatic                                              integer
        constraint tbl_subject_medical_AD_symptomatic_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    AD_symptomatic_memo                                         varchar(255),
    ms_famhxad                                                  integer
        constraint tbl_subject_medical_ms_famhxad_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    ADhx_comment                                                varchar(255)
);

alter table adrc.tbl_subject_medical
    owner to "adrc-admin";