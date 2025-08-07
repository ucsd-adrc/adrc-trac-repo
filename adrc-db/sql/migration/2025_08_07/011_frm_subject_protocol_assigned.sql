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
