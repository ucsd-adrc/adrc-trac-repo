ALTER TABLE adrc.tbl_visits
ADD COLUMN yr_in_study INTEGER,
ADD COLUMN uds_yr INTEGER,
ADD COLUMN exam_date DATE,
ADD COLUMN visit_coordinator INTEGER,
ADD COLUMN coordinator_location VARCHAR(255),
ADD COLUMN neuro_date TIMESTAMP WITH TIME ZONE,
ADD COLUMN visit_md INTEGER,
ADD COLUMN md_location VARCHAR(255),
ADD COLUMN psych_date DATE,
ADD COLUMN visit_psychometrist INTEGER,
ADD COLUMN psychometrist_location VARCHAR(255),
ADD COLUMN biometrics_date DATE,
ADD COLUMN visit_biometrist INTEGER,
ADD COLUMN ncrad_date_collected DATE,
ADD COLUMN ncrad_date_sent DATE,
ADD COLUMN local_lab_date_sent DATE,
ADD COLUMN notes TEXT,
ADD COLUMN diagnosis_call_made VARCHAR(255),
ADD COLUMN diagnosis_call_date DATE,
ADD COLUMN diagnosis_call_clinician VARCHAR(255),
ADD COLUMN diagnosis_call_note VARCHAR(255),
ADD COLUMN diagnosis_letter_sent VARCHAR(255),
ADD COLUMN diagnosis_letter_send_date DATE,
ADD COLUMN feedback_letter_sent VARCHAR(255),
ADD COLUMN feedback_letter_send_date DATE,
ADD COLUMN apt_letter_sent VARCHAR(255),
ADD COLUMN apt_letter_send_date DATE,
ADD COLUMN visit_transportation_provided BOOLEAN,
ADD COLUMN compensation_made VARCHAR(255),
ADD COLUMN compensation_note VARCHAR(255);

CREATE OR REPLACE FUNCTION adrc.fn_inc_yr_in_study_and_long_import_check()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF (NEW.yr_in_study <> 0 AND NEW.source_protocol IS NULL) THEN
        NEW.source_protocol = 'Longitudinal Import';
    ELSEIF (
        -- check if all score fields are empty
        NEW.mmse_date IS NULL AND 
        NEW.mmse IS NULL AND 
        NEW.moca_date IS NULL AND 
        NEW.moca IS NULL AND 
        NEW.drs_date IS NULL AND 
        NEW.drs IS NULL AND 
        NEW.dx_date IS NULL AND 
        NEW.dx IS NULL AND 
        NEW.cdr_date IS NULL AND 
        NEW.cdr_glob IS NULL AND 
        NEW.neuro_dx IS NULL AND 
        NEW.visit_date IS NULL AND 
        NEW.lm_date IS NULL AND 
        NEW.lm_immediate_recall IS NULL AND 
        NEW.lm_delayed_recall IS NULL AND 
        NEW.cs_date IS NULL AND 
        NEW.cs_immediate_recall IS NULL AND
        NEW.cs_delayed_recall IS NULL AND 
        NEW.source_protocol IS NULL AND 
        NEW.cog_comment IS NULL AND 
        NEW.moca_mis IS NULL AND 
        NEW.t_moca IS NULL AND 
        NEW.neuro_dx_other IS NULL AND 
        NEW.contact_memory_prob IS NULL AND 
        NEW.contact_memory_prob_onset_yr IS NULL
    ) THEN 
        NEW.yr_in_study = COALESCE((SELECT MAX(yr_in_study) + 1 FROM adrc.tbl_visits WHERE NEW.subject_id = subject_id), 1);
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_increment_yr_in_study
BEFORE INSERT ON adrc.tbl_visits
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_inc_yr_in_study_and_long_import_check();

CREATE OR REPLACE FUNCTION adrc.fn_increment_uds_yr()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF (
        -- check if all score fields are empty
        NEW.mmse_date IS NULL AND 
        NEW.mmse IS NULL AND 
        NEW.moca_date IS NULL AND 
        NEW.moca IS NULL AND 
        NEW.drs_date IS NULL AND 
        NEW.drs IS NULL AND 
        NEW.dx_date IS NULL AND 
        NEW.dx IS NULL AND 
        NEW.cdr_date IS NULL AND 
        NEW.cdr_glob IS NULL AND 
        NEW.neuro_dx IS NULL AND 
        NEW.visit_date IS NULL AND 
        NEW.lm_date IS NULL AND 
        NEW.lm_immediate_recall IS NULL AND 
        NEW.lm_delayed_recall IS NULL AND 
        NEW.cs_date IS NULL AND 
        NEW.cs_immediate_recall IS NULL AND
        NEW.cs_delayed_recall IS NULL AND 
        NEW.source_protocol IS NULL AND 
        NEW.cog_comment IS NULL AND 
        NEW.moca_mis IS NULL AND 
        NEW.t_moca IS NULL AND 
        NEW.neuro_dx_other IS NULL AND 
        NEW.contact_memory_prob IS NULL AND 
        NEW.contact_memory_prob_onset_yr IS NULL
    ) THEN
        NEW.uds_yr = COALESCE((SELECT MAX(uds_yr) + 1 FROM adrc.tbl_visits WHERE NEW.subject_id = subject_id), 1);
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_increment_uds_yr
BEFORE INSERT ON adrc.tbl_visits
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_increment_uds_yr();
