ALTER TABLE adrc.tbl_subject_screen ADD column ms_stroke                                                   varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_stroke_memo                                              varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_cancer                                                   varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_cancer_memo                                              varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_diabetes_insulinDep                                      varchar(255);
-- + ms_diabetes_insulin_dep_memo
ALTER TABLE adrc.tbl_subject_screen ADD column ms_HeadTraum_wloss                                          varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_trauma_comment                                           varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_psychiatric_dx                                           varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_psychiatric_dx_memo                                      varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_dementia_dx                                              varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_dementia_dx_memo                                         varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_mci_dx                                                   varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_mci_dx_memo                                              varchar(255);
ALTER TABLE adrc.tbl_subject        ADD column procedure_agree_lumbar_puncture_con                         varchar(255);
ALTER TABLE adrc.tbl_subject        ADD column procedure_agree_consent_lumbar_puncture_note                text;
ALTER TABLE adrc.tbl_subject        ADD column procedure_agree_consent_imaging_con                         varchar(255);
ALTER TABLE adrc.tbl_subject        ADD column procedure_agree_consent_imaging_note                        text;
ALTER TABLE adrc.tbl_subject        ADD column procedure_agree_consent_amyloid_imaging_con                 varchar(255);
ALTER TABLE adrc.tbl_subject        ADD column procedure_agree_consent_pet_note                            text;
ALTER TABLE adrc.tbl_subject_screen ADD column AD_disease_modifying                                        varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column AD_disease_modifying_memo                                   varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column AD_symptomatic                                              varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column AD_symptomatic_memo                                         varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ms_famhxad                                                  varchar(255);
ALTER TABLE adrc.tbl_subject_screen ADD column ADhx_comment                                                varchar(255);

-- removal: not part of docs after initial table definition
-- ALTER TABLE adrc.tbl_subject_screen ADD column last_dx                                                     varchar(255);
-- ALTER TABLE adrc.tbl_subject_screen ADD column contact_dx                                                  varchar(255);