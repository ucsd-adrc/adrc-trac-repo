create table adrc.tbl_subject_medical
(
    id                                                          serial
        primary key,
    create_date                                                 timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                                                   varchar(255)             default ''::character varying,
    ms_heartattack                                              integer,
    ms_heartattack_memo                                         varchar(255),
    ms_pacemaker                                                integer,
    ms_pacemaker_memo                                           varchar(255),
    ms_otherheart                                               integer,
    ms_otherheart_memo                                          varchar(255),
    ms_stroke                                                   integer,
    ms_stroke_memo                                              varchar(255),
    ms_hypertension                                             integer,
    ms_hypertension_memo                                        varchar(255),
    ms_diabetes_insulinDep                                      integer,
    demographic_procedure_agree_lumbar_puncture_con             integer,
    demographic_procedure_agree_consent_lumbar_puncture_note    text,
    demographic_procedure_agree_consent_imaging_con             integer,
    demographic_procedure_agree_consent_imaging_note            text,
    ms_notes                                                    text,
    ms_admeds                                                   integer,
    ms_admeds_memo                                              varchar(255),
    ms_pdmeds                                                   integer,
    ms_pdmeds_memo                                              varchar(255)
    ms_famhxpd                                                  integer,
    PDhx_who1                                                   integer,
    PDwho1_ageon                                                integer,
    PDhx_who2                                                   integer,
    PDwho2_ageon                                                integer,
    PDhx_who3                                                   integer,
    PDwho3_ageon                                                integer,
    ms_famhxad                                                  integer,
    ADhx_who1                                                   integer,
    ADwho1_ageon                                                integer,
    ADwho1_type                                                 integer,
    ADhx_who2                                                   integer,
    ADwho2_ageon                                                integer,
    ADwho2_type                                                 integer,
    ADhx_who3                                                   integer,
    ADwho3_ageon                                                integer,
    ADwho3_type                                                 integer
);

alter table adrc.tbl_subject_medical
    owner to "adrc-admin";