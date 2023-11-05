create table adrc.tbl_subject_demographics
(
    id                                                          serial
        primary key,
    create_date                                                 timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                                                   varchar(255)             default ''::character varying,
    dob                                                         date,
    gender_id                                                   integer
        constraint tbl_subject_demographics_gender_id_fk
            references adrc.combo_demographic_gender
            on update cascade,
    marital_status_id                                           integer
        constraint tbl_subject_demographics_marital_status_id_fk
            references adrc.combo_demographic_marital_status
            on update cascade,
    handedness_id                                               integer
        constraint tbl_subject_demographics_handedness_id_fk
            references adrc.combo_demographic_handedness
            on update cascade,
    subject_occupation                                          varchar(255),
    veteran                                                     integer
        constraint tbl_subject_demographics_veteran_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    race_id                                                     integer
        constraint tbl_subject_demographics_race_id_fk
            references adrc.combo_demographic_race
            on update cascade,
    race_additional_id                                          integer
        constraint tbl_subject_demographics_race_additional_id_fk
            references adrc.combo_demographic_race
            on update cascade,
    hispanic_id                                                 integer
        constraint tbl_subject_demographics_hispanic_id_fk
            references adrc.combo_yes_no_decline
            on update cascade,
    hispanic_country_origin_id                                  integer
        constraint tbl_subject_demographics_hispanic_country_origin_id_fk
            references adrc.combo_demographic_country_origin
            on update cascade,
    education_comment                                           text,
    education_literate                                          integer
        constraint tbl_subject_demographics_education_literate_fk
            references adrc.combo_yes_no_maybe
            on update cascade,
    education_potential                                         varchar(255),
    study_partner                                               integer
        constraint tbl_subject_demographics_study_partner_fk
            references adrc.combo_yes_no_maybe
            on update cascade,
    vip                                                         integer
        constraint tbl_subject_demographics_vip_fk
            references adrc.combo_yes_unknown
            on update cascade,
    informant                                                   integer,
    ucsd_med_rec_number                                         varchar(255),
    ucsd_billing_number                                         varchar(255),
    ucsd_billing_expiration                                     date,
    guid                                                        varchar(255),
    language_1_id                                               integer
        constraint tbl_subject_demographics_language_1_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    language_2_id                                               integer
        constraint tbl_subject_demographics_language_2_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    language_3_id                                               integer
        constraint tbl_subject_demographics_language_3_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    language_testing_id                                         integer
        constraint tbl_subject_demographics_language_testing_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    language_caregiver_id                                       integer
        constraint tbl_subject_demographics_language_caregiver_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    language_info_from_id                                       integer
        constraint tbl_subject_demographics_language_info_from_id_fk
            references adrc.combo_subject_contact_type
            on update cascade,
    language_1_degree_id                                        integer
        constraint tbl_subject_demographics_language_1_degree_id_fk
            references adrc.combo_demographic_language_degree
            on update cascade,
    language_2_degree_id                                        integer
        constraint tbl_subject_demographics_language_1_degree_id_fk
            references adrc.combo_demographic_language_degree
            on update cascade,
    language_3_degree_id                                        integer
        constraint tbl_subject_demographics_language_1_degree_id_fk
            references adrc.combo_demographic_language_degree
            on update cascade,
    comments                                                    text,
);

alter table adrc.tbl_subject_demographics
    owner to "adrc-admin";

