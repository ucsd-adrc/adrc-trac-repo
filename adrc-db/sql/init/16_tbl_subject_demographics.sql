create table adrc.tbl_subject_demographics
(
    id                                                          serial
        primary key,
    create_date                                                 timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                                                   varchar(255)             default ''::character varying,
    dob                                                         date,
    demographic_sex_at_birth                                    varchar(255),
    demographic_gender                                          varchar(255),
    demographic_gender_is_other                                 boolean,
    demographic_gender_other                                    varchar(255),
    demographic_marital_status                                  varchar(255),
    demographic_handedness                                      varchar(255),
    subject_occupation                                          varchar(255),
    veteran                                                     varchar(255),
    demographic_race                                            varchar(255),
    demographic_race_additional                                 varchar(255),
    hispanic                                                    varchar(255),
    demographic_country_origin                                  varchar(255),
    education_level                                             integer,
    education_comment                                           text,
    education_potential                                         varchar(255),
    demographic_language_1                                      varchar(255),
    demographic_language_2                                      varchar(255),
    demographic_language_3                                      varchar(255),
    demographic_language_testing                                varchar(255),
    demographic_language_caregiver                              varchar(255),
    subject_contact_type                                        varchar(255),
    demographic_language_1_degree                               varchar(255),
    demographic_language_2_degree                               varchar(255),
    demographic_language_3_degree                               varchar(255)
);

alter table adrc.tbl_subject_demographics
    owner to "adrc-admin";

