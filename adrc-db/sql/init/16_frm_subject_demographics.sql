ALTER TABLE adrc.tbl_subject ADD column dob                                                         date;
ALTER TABLE adrc.tbl_subject ADD column demographic_sex_at_birth                                    varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_gender                                          varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_marital_status                                  varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_handedness                                      varchar(255);
ALTER TABLE adrc.tbl_subject ADD column subject_occupation                                          varchar(255);
ALTER TABLE adrc.tbl_subject ADD column veteran                                                     varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_race                                            varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_race_additional                                 varchar(255);
ALTER TABLE adrc.tbl_subject ADD column hispanic                                                    varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_country_origin                                  varchar(255);
ALTER TABLE adrc.tbl_subject ADD column education_level                                             integer;
ALTER TABLE adrc.tbl_subject ADD column education_comment                                           text;
ALTER TABLE adrc.tbl_subject ADD column demographic_language_1                                      varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_language_1_degree                               varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_language_2                                      varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_language_2_degree                               varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_language_3                                      varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_language_3_degree                               varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_language_testing                                varchar(255);
ALTER TABLE adrc.tbl_subject ADD column demographic_language_caregiver                              varchar(255);
ALTER TABLE adrc.tbl_subject ADD column subject_contact_type                                        varchar(255);

-- removal requested after initial table definition
-- ALTER TABLE adrc.tbl_subject ADD column education_potential                                         varchar(255);