create table adrc.tbl_subject_medical
(
    id                                                          serial
        primary key,
    create_date                                                 timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                                                   varchar(255)             default ''::character varying,
    ms_heartattack                                              integer
        constraint tbl_subject_medical_ms_heartattack_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_heartattack_memo                                         varchar(255),
    ms_pacemaker                                                integer
        constraint tbl_subject_medical_ms_pacemaker_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_pacemaker_memo                                           varchar(255),
    ms_otherheart                                               integer
        constraint tbl_subject_medical_ms_otherheart _fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_otherheart_memo                                          varchar(255),
    ms_stroke                                                   integer
        constraint tbl_subject_medical_ms_stroke_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_stroke_memo                                              varchar(255),
    ms_hypertension                                             integer
        constraint tbl_subject_medical_ms_hypertension_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    ms_hypertension_memo                                        varchar(255),
    ms_diabetes_insulinDep                                      integer
        constraint tbl_subject_medical_ms_diabetes_insulinDep_fk
            references adrc.combo_yes_no_med_hx
            on update cascade,
    demographic_procedure_agree_lumbar_puncture_con             integer
        constraint tbl_subject_medical_demographic_procedure_agree_lumbar_puncture_con_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    demographic_procedure_agree_consent_lumbar_puncture_note    text,
    demographic_procedure_agree_consent_imaging_con             integer
        constraint tbl_subject_medical_demographic_procedure_agree_consent_imaging_con_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    demographic_procedure_agree_consent_imaging_note            text,
    ms_notes                                                    text,
    ms_admeds                                                   integer
        constraint tbl_subject_medical_ms_admeds_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    ms_admeds_memo                                              varchar(255),
    ms_pdmeds                                                   integer
        constraint tbl_subject_medical_ms_pdmeds_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    ms_pdmeds_memo                                              varchar(255),
    ms_famhxpd                                                  integer
        constraint tbl_subject_medical_ms_famhxpd_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    PDhx_who1                                                   integer
        constraint tbl_subject_medical_PDhx_who1_fk
            references adrc.combo_subject_fam_relation
            on update cascade,
    PDwho1_ageon                                                integer
        constraint tbl_subject_medical_PDwho1_ageon_fk
            references adrc.combo_subject_ageon
            on update cascade,
    PDhx_who2                                                   integer
        constraint tbl_subject_medical_PDhx_who2_fk
            references adrc.combo_subject_fam_relation
            on update cascade,
    PDwho2_ageon                                                integer
        constraint tbl_subject_medical_PDwho2_ageon_fk
            references adrc.combo_subject_ageon
            on update cascade,
    PDhx_who3                                                   integer
        constraint tbl_subject_medical_PDhx_who3_fk
            references adrc.combo_subject_fam_relation
            on update cascade,
    PDwho3_ageon                                                integer
        constraint tbl_subject_medical_PDwho3_ageon_fk
            references adrc.combo_subject_ageon
            on update cascade,
    ms_famhxad                                                  integer
        constraint tbl_subject_medical_ms_famhxad_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    ADhx_who1                                                   integer
        constraint tbl_subject_medical_ADhx_who1_fk
            references adrc.combo_subject_fam_relation
            on update cascade,
    ADwho1_ageon                                                integer
        constraint tbl_subject_medical_ADwho1_ageon_fk
            references adrc.combo_subject_ageon
            on update cascade,
    ADwho1_type                                                 integer
        constraint tbl_subject_medical_ADwho1_type_fk
            references adrc.Tbl_ComboDx
            on update cascade,
    ADhx_who2                                                   integer
        constraint tbl_subject_medical_ADhx_who2_fk
            references adrc.combo_subject_fam_relation
            on update cascade,
    ADwho2_ageon                                                integer
        constraint tbl_subject_medical_ADwho2_ageon_fk
            references adrc.combo_subject_ageon
            on update cascade,
    ADwho2_type                                                 integer
        constraint tbl_subject_medical_ADwho2_type_fk
            references adrc.Tbl_ComboDx
            on update cascade,
    ADhx_who3                                                   integer
        constraint tbl_subject_medical_ADhx_who3_fk
            references adrc.combo_subject_fam_relation
            on update cascade,
    ADwho3_ageon                                                integer
        constraint tbl_subject_medical_ADwho3_ageon_fk
            references adrc.combo_subject_ageon
            on update cascade,
    ADwho3_type                                                 integer
        constraint tbl_subject_medical_ADwho3_type_fk
            references adrc.Tbl_ComboDx
            on update cascade
);

alter table adrc.tbl_subject_medical
    owner to "adrc-admin";