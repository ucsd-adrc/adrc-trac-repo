create table adrc.tbl_subject_demographics
(
    id                                                          serial
        primary key,
    create_date                                                 timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                                                   varchar(255)             default ''::character varying,
    dob                                                         date,
    demographic_sex_at_birth_id                                 integer
        constraint tbl_subject_demographics_demographic_sex_at_birth_id_fk
            references adrc.combo_demographic_sex_at_birth
            on update cascade,
    demographic_gender_id                                       integer
        constraint tbl_subject_demographics_demographic_gender_id_fk
            references adrc.combo_demographic_gender
            on update cascade,
    demographic_gender_other                                    varchar(255)        
    demographic_marital_status_id                               integer
        constraint tbl_subject_demographics_demographic_marital_status_id_fk
            references adrc.combo_demographic_marital_status
            on update cascade,
    demographic_handedness_id                                   integer
        constraint tbl_subject_demographics_demographic_handedness_id_fk
            references adrc.combo_demographic_handedness
            on update cascade,
    subject_occupation                                          varchar(255),
    veteran                                                     integer
        constraint tbl_subject_demographics_veteran_fk
            references adrc.combo_yes_no_unknown
            on update cascade,
    demographic_race_id                                         integer
        constraint tbl_subject_demographics_demographic_race_id_fk
            references adrc.combo_demographic_race
            on update cascade,
    demographic_race_additional_id                              integer
        constraint tbl_subject_demographics_demographic_race_additional_id_fk
            references adrc.combo_demographic_race
            on update cascade,
    hispanic_id                                                 integer
        constraint tbl_subject_demographics_hispanic_id_fk
            references adrc.combo_yes_no_decline
            on update cascade,
    demographic_country_origin_id                               integer
        constraint tbl_subject_demographics_demographic_country_origin_id_fk
            references adrc.combo_demographic_country_origin
            on update cascade,
    education_comment                                           text,
    education_potential                                         varchar(255),
    informant                                                   integer,
    demographic_language_1_id                                   integer
        constraint tbl_subject_demographics_demographic_language_1_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    demographic_language_2_id                                   integer
        constraint tbl_subject_demographics_demographic_language_2_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    demographic_language_3_id                                   integer
        constraint tbl_subject_demographics_demographic_language_3_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    demographic_language_testing_id                             integer
        constraint tbl_subject_demographics_demographic_language_testing_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    demographic_language_caregiver_id                           integer
        constraint tbl_subject_demographics_demographic_language_caregiver_id_fk
            references adrc.combo_demographic_language
            on update cascade,
    subject_contact_type_id                                     integer
        constraint tbl_subject_demographics_subject_contact_type_id_fk
            references adrc.combo_subject_contact_type
            on update cascade,
    demographic_language_1_degree_id                            integer
        constraint tbl_subject_demographics_demographic_language_1_degree_id_fk
            references adrc.combo_demographic_language_degree
            on update cascade,
    demographic_language_2_degree_id                            integer
        constraint tbl_subject_demographics_demographic_language_2_degree_id_fk
            references adrc.combo_demographic_language_degree
            on update cascade,
    demographic_language_3_degree_id                            integer
        constraint tbl_subject_demographics_demographic_language_3_degree_id_fk
            references adrc.combo_demographic_language_degree
            on update cascade,
);

alter table adrc.tbl_subject_demographics
    owner to "adrc-admin";

