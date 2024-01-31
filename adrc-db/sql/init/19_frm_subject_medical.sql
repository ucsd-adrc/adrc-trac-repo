ALTER TABLE adrc.tbl_subject_screen 
ADD COLUMN ms_stroke                                                   VARCHAR(255),
ADD COLUMN ms_stroke_memo                                              VARCHAR(255),
ADD COLUMN ms_cancer                                                   VARCHAR(255),
ADD COLUMN ms_cancer_memo                                              VARCHAR(255),
ADD COLUMN ms_diabetes_insulinDep                                      VARCHAR(255),
-- + ms_diabetes_insulin_dep_memo
ADD COLUMN ms_HeadTraum_wloss                                          VARCHAR(255),
ADD COLUMN ms_trauma_comment                                           VARCHAR(255),
ADD COLUMN ms_psychiatric_dx                                           VARCHAR(255),
ADD COLUMN ms_psychiatric_dx_memo                                      VARCHAR(255),
ADD COLUMN ms_dementia_dx                                              VARCHAR(255),
ADD COLUMN ms_dementia_dx_memo                                         VARCHAR(255),
ADD COLUMN ms_mci_dx                                                   VARCHAR(255),
ADD COLUMN ms_mci_dx_memo                                              VARCHAR(255),
ADD COLUMN AD_disease_modifying                                        VARCHAR(255),
ADD COLUMN AD_disease_modifying_memo                                   VARCHAR(255),
ADD COLUMN AD_symptomatic                                              VARCHAR(255),
ADD COLUMN AD_symptomatic_memo                                         VARCHAR(255),
ADD COLUMN ms_famhxad                                                  VARCHAR(255),
ADD COLUMN ADhx_comment                                                VARCHAR(255);

ALTER TABLE adrc.tbl_subject
ADD COLUMN procedure_agree_lumbar_puncture_con                         VARCHAR(255),
ADD COLUMN procedure_agree_consent_lumbar_puncture_note                TEXT,
ADD COLUMN procedure_agree_consent_imaging_con                         VARCHAR(255),
ADD COLUMN procedure_agree_consent_imaging_note                        TEXT,
ADD COLUMN procedure_agree_consent_amyloid_imaging_con                 VARCHAR(255),
ADD COLUMN procedure_agree_consent_pet_note                            TEXT;


-- removal: NOT part of docs after initial TABLE definition
-- ALTER TABLE adrc.tbl_subject_screen ADD COLUMN last_dx                                                     VARCHAR(255);
-- ALTER TABLE adrc.tbl_subject_screen ADD COLUMN contact_dx                                                  VARCHAR(255);