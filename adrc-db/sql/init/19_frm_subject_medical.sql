ALTER TABLE adrc.tbl_subject_screen 
ADD COLUMN ms_stroke                                                   varchar(255),
ADD COLUMN ms_stroke_memo                                              varchar(255),
ADD COLUMN ms_cancer                                                   varchar(255),
ADD COLUMN ms_cancer_memo                                              varchar(255),
ADD COLUMN ms_diabetes_insulinDep                                      varchar(255),
-- + ms_diabetes_insulin_dep_memo
ADD COLUMN ms_HeadTraum_wloss                                          varchar(255),
ADD COLUMN ms_trauma_comment                                           varchar(255),
ADD COLUMN ms_psychiatric_dx                                           varchar(255),
ADD COLUMN ms_psychiatric_dx_memo                                      varchar(255),
ADD COLUMN ms_dementia_dx                                              varchar(255),
ADD COLUMN ms_dementia_dx_memo                                         varchar(255),
ADD COLUMN ms_mci_dx                                                   varchar(255),
ADD COLUMN ms_mci_dx_memo                                              varchar(255),
ADD COLUMN AD_disease_modifying                                        varchar(255),
ADD COLUMN AD_disease_modifying_memo                                   varchar(255),
ADD COLUMN AD_symptomatic                                              varchar(255),
ADD COLUMN AD_symptomatic_memo                                         varchar(255),
ADD COLUMN ms_famhxad                                                  varchar(255),
ADD COLUMN ADhx_comment                                                varchar(255);

ALTER TABLE adrc.tbl_subject
ADD COLUMN procedure_agree_lumbar_puncture_con                         varchar(255),
ADD COLUMN procedure_agree_consent_lumbar_puncture_note                text,
ADD COLUMN procedure_agree_consent_imaging_con                         varchar(255),
ADD COLUMN procedure_agree_consent_imaging_note                        text,
ADD COLUMN procedure_agree_consent_amyloid_imaging_con                 varchar(255),
ADD COLUMN procedure_agree_consent_pet_note                            text;


-- removal: not part of docs after initial table definition
-- ALTER TABLE adrc.tbl_subject_screen ADD column last_dx                                                     varchar(255);
-- ALTER TABLE adrc.tbl_subject_screen ADD column contact_dx                                                  varchar(255);