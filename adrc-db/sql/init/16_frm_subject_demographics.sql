ALTER TABLE adrc.tbl_subject
ADD COLUMN email_primary VARCHAR(255),
ADD COLUMN dob DATE,
ADD COLUMN demographic_sex_at_birth VARCHAR(255),
ADD COLUMN demographic_gender VARCHAR(255),
ADD COLUMN demographic_gender_other VARCHAR(255),
ADD COLUMN demographic_marital_status_combo VARCHAR(255),
ADD COLUMN demographic_handedness VARCHAR(255),
ADD COLUMN subject_occupation VARCHAR(255),
ADD COLUMN veteran VARCHAR(255),
ADD COLUMN demographic_race VARCHAR(255) [],
ADD COLUMN demographic_race_additional VARCHAR(255),
ADD COLUMN hispanic VARCHAR(255),
ADD COLUMN demographic_country_origin VARCHAR(255) [],
ADD COLUMN education_level INTEGER,
ADD COLUMN education_highest VARCHAR(255),
ADD COLUMN demographic_language_1 VARCHAR(255),
ADD COLUMN demographic_language_1_degree VARCHAR(255),
ADD COLUMN demographic_language_2 VARCHAR(255),
ADD COLUMN demographic_language_2_degree VARCHAR(255),
ADD COLUMN demographic_language_3 VARCHAR(255),
ADD COLUMN demographic_language_3_degree VARCHAR(255),
ADD COLUMN demographic_language_testing VARCHAR(255),
ADD COLUMN demographic_language_caregiver VARCHAR(255),
ADD COLUMN subject_contact_type VARCHAR(255),
ADD COLUMN agreements_last_reviewed DATE,

-- removal requested after initial TABLE definition
-- ADD COLUMN education_potential                                         VARCHAR(255);

ADD CONSTRAINT tbl_subject_name
UNIQUE (first_name, middle_name, last_name, dob, email_primary);

CREATE OR REPLACE FUNCTION adrc.fn_demographic_race_hispanic()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF 'Hispanic or Latino' = ANY (NEW.demographic_race) THEN
        NEW.hispanic = 'Yes';
    ELSE
        NEW.hispanic = 'No';
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_demographic_race_hispanic
BEFORE INSERT OR UPDATE OF demographic_race ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_demographic_race_hispanic();

CREATE OR REPLACE FUNCTION adrc.fn_insert_email_to_contact()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO adrc.tbl_subject_contacts (subject_id, contact_type, email_primary)
    VALUES (NEW.id, 'Subject', NEW.email_primary);

    RETURN NULL;
END;
$$;

CREATE TRIGGER tgr_insert_email_to_contact
AFTER INSERT ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_insert_email_to_contact();
