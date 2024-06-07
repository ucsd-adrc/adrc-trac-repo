ALTER TABLE adrc.tbl_subject_referred
ADD COLUMN referral_source_combo                        VARCHAR(255),
ADD COLUMN subject_referred_status_date                 DATE,
ADD COLUMN subject_referred_status_combo                VARCHAR(255),
ADD COLUMN subject_referred_status_reason               VARCHAR(255),
ADD COLUMN subject_referred_status_comment              VARCHAR(255),
ADD COLUMN protocol_key                                 VARCHAR(255),
ADD COLUMN consent_date                                 DATE;

CREATE OR REPLACE FUNCTION adrc.fn_set_consent_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$ 
BEGIN
    NEW.consent_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_consent_date
BEFORE INSERT OR UPDATE OF subject_referred_status_combo ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (NEW.subject_referred_status_combo = 'ENROLLED/CONSENTED' AND NEW.consent_date IS NULL)
EXECUTE FUNCTION adrc.fn_set_consent_date();

CREATE OR REPLACE FUNCTION adrc.fn_set_status_date()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$ 
BEGIN
    NEW.subject_referred_status_date = CURRENT_DATE;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER tgr_status_date
BEFORE UPDATE OF subject_referred_status_combo ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (OLD.subject_referred_status_combo IS DISTINCT FROM NEW.subject_referred_status_combo)
EXECUTE FUNCTION adrc.fn_set_status_date();