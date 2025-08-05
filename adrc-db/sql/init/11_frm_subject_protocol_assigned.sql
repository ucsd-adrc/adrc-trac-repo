ALTER TABLE adrc.tbl_subject_referred
ADD COLUMN referral_source_combo VARCHAR(255),
ADD COLUMN subject_referred_status_date DATE,
ADD COLUMN subject_referred_status_combo VARCHAR(255),
ADD COLUMN subject_referred_status_reason VARCHAR(255),
ADD COLUMN subject_referred_status_comment VARCHAR(255),
ADD COLUMN protocol_key VARCHAR(255),
ADD COLUMN consent_date DATE;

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

CREATE OR REPLACE FUNCTION adrc.fn_set_participant_id_on_long_id_update()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE adrc.tbl_subject_referred
    SET protocol_key = NEW.adrc_long_id
    WHERE subject_id = NEW.id AND protocol_id = 55;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_set_participant_id_on_long_id_update
AFTER UPDATE OF adrc_long_id ON adrc.tbl_subject
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_set_participant_id_on_long_id_update();

CREATE OR REPLACE FUNCTION adrc.fn_set_participant_id()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    subj_ids RECORD;
BEGIN
    SELECT id, adrc_long_id
    INTO subj_ids
    FROM adrc.tbl_subject
    WHERE id = NEW.subject_id;

    IF NEW.protocol_id = 346 THEN
        NEW.protocol_key = subj_ids.id;
    ELSE
        NEW.protocol_key = subj_ids.adrc_long_id;
    END IF;

    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_set_participant_id
BEFORE INSERT OR UPDATE OF protocol_key ON adrc.tbl_subject_referred
FOR EACH ROW
WHEN (new.protocol_id IN (55, 346))
EXECUTE FUNCTION adrc.fn_set_participant_id();
