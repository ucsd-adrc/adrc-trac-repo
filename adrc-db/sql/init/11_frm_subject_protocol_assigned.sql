ALTER TABLE adrc.tbl_subject_referred
ADD COLUMN referral_source_combo VARCHAR(255),
ADD COLUMN subject_referred_status_date DATE,
ADD COLUMN subject_referred_status_combo VARCHAR(255),
ADD COLUMN subject_referred_status_reason VARCHAR(255),
ADD COLUMN subject_referred_status_comment VARCHAR(255),
ADD COLUMN protocol_key VARCHAR(255),
ADD COLUMN consent_date DATE;

CREATE OR REPLACE FUNCTION adrc.fn_create_linked_entries_on_subject_insert()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO adrc.tbl_subject_screen (subject_id)
    VALUES (NEW.id);
    INSERT INTO adrc.tbl_recruitment (subject_id)
    VALUES (NEW.id);
    RETURN NULL;
END;
$$;

CREATE TRIGGER tgr_create_linked_entries_on_subject_insert
AFTER INSERT ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_create_linked_entries_on_subject_insert();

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
WHEN (new.subject_referred_status_combo = 'ENROLLED/CONSENTED' AND new.consent_date IS NULL)
EXECUTE FUNCTION adrc.fn_set_consent_date();

CREATE OR REPLACE FUNCTION adrc.fn_set_status_combo_deceased()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF pg_trigger_depth() <= 1 THEN
        UPDATE adrc.tbl_subject_referred
        SET subject_referred_status_combo = 'POST-CONSENT-DIED'
        WHERE subject_id = NEW.subject_id AND protocol_id IN (55, 346);
    END IF;
    RETURN NULL;
END;
$$;

CREATE TRIGGER tgr_set_status_combo_deceased
AFTER INSERT OR UPDATE OF subject_referred_status_combo ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (new.subject_referred_status_combo = 'POST-CONSENT-DIED' AND new.protocol_id IN (55, 346))
EXECUTE FUNCTION adrc.fn_set_status_combo_deceased();
