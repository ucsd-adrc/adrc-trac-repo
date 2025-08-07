ALTER TABLE adrc.tbl_subject
ADD COLUMN email_primary VARCHAR(255),
DROP CONSTRAINT tbl_subject_name;

ALTER TABLE adrc.tbl_subjectbject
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
