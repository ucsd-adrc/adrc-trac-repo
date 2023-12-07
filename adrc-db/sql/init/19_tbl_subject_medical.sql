create table adrc.tbl_subject_medical
(
    id                                                          serial
        primary key,
    create_date                                                 timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                                                   varchar(255)             default ''::character varying,
    ms_stroke                                                   varchar(255),
    ms_stroke_memo                                              varchar(255),
    ms_cancer                                                   varchar(255),
    ms_cancer_memo                                              varchar(255),
    ms_diabetes_insulinDep                                      varchar(255),
    ms_HeadTraum_wloss                                          varchar(255),
    ms_trauma_comment                                           varchar(255),
    ms_psychiatric_dx                                           varchar(255),
    ms_psychiatric_dx_memo                                      varchar(255),
    ms_dementia_dx                                              varchar(255),
    ms_dementia_dx_memo                                         varchar(255),
    ms_mci_dx                                                   varchar(255),
    ms_mci_dx_memo                                              varchar(255),
    procedure_agree_lumbar_puncture_con                         varchar(255),
    procedure_agree_consent_lumbar_puncture_note                text,
    procedure_agree_consent_imaging_con                         varchar(255),
    procedure_agree_consent_imaging_note                        text,
    procedure_agree_consent_amyloid_imaging_con                 varchar(255),
    procedure_agree_consent_pet_note                            text,
    AD_disease_modifying                                        varchar(255),
    AD_disease_modifying_memo                                   varchar(255),
    AD_symptomatic                                              varchar(255),
    AD_symptomatic_memo                                         varchar(255),
    ms_famhxad                                                  varchar(255),
    ADhx_comment                                                varchar(255)
);

alter table adrc.tbl_subject_medical
    owner to "adrc-admin";