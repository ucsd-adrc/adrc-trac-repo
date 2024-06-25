ALTER TABLE adrc.tbl_subject
ADD COLUMN naccid                                                      VARCHAR(15),
ADD COLUMN guid                                                        VARCHAR(255),
ADD COLUMN ucsd_mrn                                                    VARCHAR(255),
ADD COLUMN demographic_study_partner                                   VARCHAR(255),
ADD COLUMN demographic_study_partner_adrcid                            INTEGER,
ADD COLUMN demographic_consent_caregiver                               VARCHAR(255),
ADD COLUMN demographic_agree_consent_surrogate_signed                  VARCHAR(255),
ADD COLUMN surrogate_date                                              VARCHAR(255),
ADD COLUMN surrogate_name                                              VARCHAR(255),
ADD COLUMN consents_homebound                                          BOOLEAN,
ADD COLUMN demographic_access_to_transportation                        BOOLEAN,
ADD COLUMN demographic_agree_to_release_address_to_driver              BOOLEAN,
ADD COLUMN demographic_agree_outside_contact                           VARCHAR(255),
ADD COLUMN demographic_procedure_agree_experimental_medication         VARCHAR(255),
ADD COLUMN demographic_procedure_consent_autopsy                       VARCHAR(255),
ADD COLUMN demographic_procedure_consent_autopsy_eyes                  VARCHAR(255),
ADD COLUMN demographic_procedure_consent_autopsy_chord                 VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_imaging                 VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_imaging_con             VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_imaging_note            TEXT,
ADD COLUMN demographic_procedure_agree_lumbar_puncture                 VARCHAR(255),
ADD COLUMN demographic_procedure_agree_lumbar_puncture_con             VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_lumbar_puncture_note    TEXT,
ADD COLUMN demographic_procedure_agree_consent_amyloid_imaging         VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_amyloid_imaging_con     VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_pet_note                TEXT,
ADD COLUMN demographic_procedure_agree_consent_saliva                  VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_saliva_con              VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_saliva_note             TEXT,
ADD COLUMN demographic_procedure_agree_consent_stool                   VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_skin_punch              VARCHAR(255),
ADD COLUMN demographic_procedure_agree_consent_tcd_pwv                 VARCHAR(255),
ADD COLUMN demographic_consent_comment                                 TEXT,
ADD COLUMN dod                                                         DATE,
ADD COLUMN time_died                                                   VARCHAR(255),
ADD COLUMN cause_of_death                                              VARCHAR(255),
ADD COLUMN where_died                                                  VARCHAR(255),
ADD COLUMN autopsy                                                     VARCHAR(255),
ADD COLUMN autopsy_letter_date_sent                                    DATE,
ADD COLUMN sympathy_letter_date_sent                                   DATE,
ADD COLUMN demographic_procedure_agree_body_donation                   VARCHAR(255),
ADD COLUMN path_id                                                     VARCHAR(255),
ADD COLUMN non_adc_autopsy                                             BOOLEAN,
ADD COLUMN patient_type                                                VARCHAR(255),
ADD COLUMN patient_type_note                                           VARCHAR(255),
ADD COLUMN mortuary_plans                                              VARCHAR(255),
ADD COLUMN demographic_last_agreement_update_date                      DATE;

ALTER TABLE adrc.tbl_subject_referred
ADD COLUMN enrollment_date                                             DATE;

CREATE OR REPLACE FUNCTION adrc.fn_set_enrollment_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$ 
BEGIN
    NEW.enrollment_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_enrollment_date
BEFORE INSERT OR UPDATE OF subject_referred_status_combo ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (NEW.subject_referred_status_combo = 'ENROLLED/CONSENTED' AND NEW.enrollment_date IS NULL)
EXECUTE FUNCTION adrc.fn_set_enrollment_date();

ALTER TABLE adrc.tbl_recruitment
ADD COLUMN exclude_all_protocols                    BOOLEAN,
ADD COLUMN exclude_all_date                         DATE,
ADD COLUMN exclude_all_reason                       TEXT;

CREATE OR REPLACE FUNCTION adrc.fn_set_exclude_all_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.exclude_all_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_exclude_all_date
BEFORE INSERT OR UPDATE OF exclude_all_protocols ON adrc.tbl_recruitment
FOR EACH ROW
WHEN (new.exclude_all_protocols AND new.exclude_all_date IS NULL)
EXECUTE FUNCTION adrc.fn_set_exclude_all_date();

CREATE OR REPLACE FUNCTION adrc.fn_set_agreements_last_updated_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.demographic_last_agreement_update_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_agreements_last_updated_date_1
BEFORE INSERT ON adrc.tbl_subject
FOR EACH ROW
WHEN 
(new.demographic_agree_outside_contact IS NOT NULL OR
new.demographic_procedure_agree_experimental_medication IS NOT NULL OR
new.demographic_procedure_consent_autopsy IS NOT NULL OR
new.demographic_procedure_consent_autopsy_eyes IS NOT NULL OR
new.demographic_procedure_consent_autopsy_chord IS NOT NULL OR
new.demographic_procedure_agree_consent_imaging IS NOT NULL OR
new.demographic_procedure_agree_consent_imaging_con IS NOT NULL OR
new.demographic_procedure_agree_consent_imaging_note IS NOT NULL OR
new.demographic_procedure_agree_lumbar_puncture IS NOT NULL OR
new.demographic_procedure_agree_lumbar_puncture_con IS NOT NULL OR
new.demographic_procedure_agree_consent_lumbar_puncture_note IS NOT NULL OR
new.demographic_procedure_agree_consent_amyloid_imaging IS NOT NULL OR
new.demographic_procedure_agree_consent_amyloid_imaging_con IS NOT NULL OR
new.demographic_procedure_agree_consent_pet_note IS NOT NULL OR
new.demographic_procedure_agree_consent_saliva IS NOT NULL OR
new.demographic_procedure_agree_consent_saliva_con IS NOT NULL OR
new.demographic_procedure_agree_consent_saliva_note IS NOT NULL OR
new.demographic_procedure_agree_consent_stool IS NOT NULL OR
new.demographic_procedure_agree_consent_tcd_pwv IS NOT NULL)
EXECUTE FUNCTION adrc.fn_set_agreements_last_updated_date();

CREATE OR REPLACE TRIGGER tgr_agreements_last_updated_date_2
BEFORE UPDATE OF demographic_agree_outside_contact,
                demographic_procedure_agree_experimental_medication,
                demographic_procedure_consent_autopsy,
                demographic_procedure_consent_autopsy_eyes,
                demographic_procedure_consent_autopsy_chord,
                demographic_procedure_agree_consent_imaging,
                demographic_procedure_agree_consent_imaging_con,
                demographic_procedure_agree_consent_imaging_note,
                demographic_procedure_agree_lumbar_puncture,
                demographic_procedure_agree_lumbar_puncture_con,
                demographic_procedure_agree_consent_lumbar_puncture_note,
                demographic_procedure_agree_consent_amyloid_imaging,
                demographic_procedure_agree_consent_amyloid_imaging_con,
                demographic_procedure_agree_consent_pet_note,
                demographic_procedure_agree_consent_saliva,
                demographic_procedure_agree_consent_saliva_con,
                demographic_procedure_agree_consent_saliva_note,
                demographic_procedure_agree_consent_stool,
                demographic_procedure_agree_consent_tcd_pwv ON adrc.tbl_subject
FOR EACH ROW
WHEN 
(old.demographic_agree_outside_contact                         IS DISTINCT FROM new.demographic_agree_outside_contact OR
old.demographic_procedure_agree_experimental_medication         IS DISTINCT FROM new.demographic_procedure_agree_experimental_medication OR
old.demographic_procedure_consent_autopsy                       IS DISTINCT FROM new.demographic_procedure_consent_autopsy OR
old.demographic_procedure_consent_autopsy_eyes                  IS DISTINCT FROM new.demographic_procedure_consent_autopsy_eyes OR
old.demographic_procedure_consent_autopsy_chord                 IS DISTINCT FROM new.demographic_procedure_consent_autopsy_chord OR
old.demographic_procedure_agree_consent_imaging                 IS DISTINCT FROM new.demographic_procedure_agree_consent_imaging OR
old.demographic_procedure_agree_consent_imaging_con             IS DISTINCT FROM new.demographic_procedure_agree_consent_imaging_con OR
old.demographic_procedure_agree_consent_imaging_note            IS DISTINCT FROM new.demographic_procedure_agree_consent_imaging_note OR
old.demographic_procedure_agree_lumbar_puncture                 IS DISTINCT FROM new.demographic_procedure_agree_lumbar_puncture OR
old.demographic_procedure_agree_lumbar_puncture_con             IS DISTINCT FROM new.demographic_procedure_agree_lumbar_puncture_con OR
old.demographic_procedure_agree_consent_lumbar_puncture_note    IS DISTINCT FROM new.demographic_procedure_agree_consent_lumbar_puncture_note OR
old.demographic_procedure_agree_consent_amyloid_imaging         IS DISTINCT FROM new.demographic_procedure_agree_consent_amyloid_imaging OR
old.demographic_procedure_agree_consent_amyloid_imaging_con     IS DISTINCT FROM new.demographic_procedure_agree_consent_amyloid_imaging_con OR
old.demographic_procedure_agree_consent_pet_note                IS DISTINCT FROM new.demographic_procedure_agree_consent_pet_note OR
old.demographic_procedure_agree_consent_saliva                  IS DISTINCT FROM new.demographic_procedure_agree_consent_saliva OR
old.demographic_procedure_agree_consent_saliva_con              IS DISTINCT FROM new.demographic_procedure_agree_consent_saliva_con OR
old.demographic_procedure_agree_consent_saliva_note             IS DISTINCT FROM new.demographic_procedure_agree_consent_saliva_note OR
old.demographic_procedure_agree_consent_stool                   IS DISTINCT FROM new.demographic_procedure_agree_consent_stool OR
old.demographic_procedure_agree_consent_tcd_pwv                 IS DISTINCT FROM new.demographic_procedure_agree_consent_tcd_pwv)
EXECUTE FUNCTION adrc.fn_set_agreements_last_updated_date();

CREATE OR REPLACE FUNCTION adrc.fn_set_status_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$ 
BEGIN
    NEW.subject_referred_status_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_status_date_1
BEFORE UPDATE OF subject_referred_status_combo ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (OLD.subject_referred_status_combo IS DISTINCT FROM NEW.subject_referred_status_combo)
EXECUTE FUNCTION adrc.fn_set_status_date();

CREATE OR REPLACE TRIGGER tgr_status_date_2
BEFORE INSERT ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (NEW.subject_referred_status_combo IS NOT NULL)
EXECUTE FUNCTION adrc.fn_set_status_date();

-- removal requested after initial TABLE definition
-- ALTER TABLE adrc.tbl_subject
-- ADD COLUMN consent_registry_on_file                                    VARCHAR(255),
-- ADD COLUMN demographic_consent_version                                 VARCHAR(255),
-- ADD COLUMN demographic_consent_version_date                            DATE,
-- ADD COLUMN wants_diagnosis                                             VARCHAR(255),
-- ADD COLUMN wants_neuropsych                                            VARCHAR(255),
-- ADD COLUMN feedback_to                                                 VARCHAR(255),
-- ADD COLUMN feedback_by_email                                           VARCHAR(255),
-- ADD COLUMN demographic_procedure_agree_consent_autopsy_signed          VARCHAR(255),
-- ADD COLUMN mortuary_plans                                              VARCHAR(255),
-- ADD COLUMN demographic_procedure_agree_consent_imaging_signed          VARCHAR(255),
-- ADD COLUMN demographic_procedure_agree_lumbar_puncture_signed          VARCHAR(255),
-- ADD COLUMN demographic_veteran                                         VARCHAR(255),
-- ADD COLUMN release_records_signed                                      VARCHAR(255),
-- ADD COLUMN release_records_physician                                   VARCHAR(255);