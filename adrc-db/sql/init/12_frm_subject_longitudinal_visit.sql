ALTER TABLE adrc.tbl_visits
ADD COLUMN yr_in_study INTEGER,
ADD COLUMN uds_yr INTEGER,
ADD COLUMN exam_date DATE,
ADD COLUMN visit_coordinator INTEGER,
ADD COLUMN coordinator_location VARCHAR(255),
ADD COLUMN neuro_date DATE,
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
ADD COLUMN diagnosis_call_made VARCHAR(255), --take a look later, docs want timestamp
ADD COLUMN diagnosis_call_note VARCHAR(255),
ADD COLUMN diagnosis_letter_sent VARCHAR(255), --take a look later, docs want timestamp
ADD COLUMN feedback_letter_sent VARCHAR(255), --take a look later, docs want timestamp
ADD COLUMN apt_letter_sent VARCHAR(255), --take a look later, docs want timestamp
ADD COLUMN visit_transportation_provided BOOLEAN,
ADD COLUMN compensation_made VARCHAR(255),
ADD COLUMN compensation_note VARCHAR(255);

CREATE OR REPLACE FUNCTION adrc.increment_yr_in_study()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.yr_in_study = COALESCE((SELECT MAX(yr_in_study) + 1 FROM adrc.tbl_visits WHERE NEW.subject_id = subject_id), 0);
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_increment_yr_in_study
BEFORE INSERT ON adrc.tbl_visits
FOR EACH ROW
EXECUTE FUNCTION adrc.increment_yr_in_study();

CREATE OR REPLACE FUNCTION adrc.increment_uds_yr()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.uds_yr = COALESCE((SELECT MAX(uds_yr) + 1 FROM adrc.tbl_visits WHERE NEW.subject_id = subject_id), 0);
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_increment_uds_yr
BEFORE INSERT ON adrc.tbl_visits
FOR EACH ROW
EXECUTE FUNCTION adrc.increment_uds_yr();
