ALTER TABLE adrc.tbl_subject ADD COLUMN dob                                                         DATE;
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_sex_at_birth                                    VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_gender                                          VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_marital_status                                  VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_handedness                                      VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN subject_occupation                                          VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN veteran                                                     VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_race                                            VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_race_additional                                 VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN hispanic                                                    VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_country_origin                                  VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN education_level                                             INTEGER;
ALTER TABLE adrc.tbl_subject ADD COLUMN education_comment                                           TEXT;
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_language_1                                      VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_language_1_degree                               VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_language_2                                      VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_language_2_degree                               VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_language_3                                      VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_language_3_degree                               VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_language_testing                                VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN demographic_language_caregiver                              VARCHAR(255);
ALTER TABLE adrc.tbl_subject ADD COLUMN subject_contact_type                                        VARCHAR(255);

-- removal requested after initial TABLE definition
-- ALTER TABLE adrc.tbl_subject ADD COLUMN education_potential                                         VARCHAR(255);