ALTER TABLE adrc.tbl_subject_referred
ADD COLUMN referral_source_combo            VARCHAR(255),
ADD COLUMN subject_referred_status_date     DATE,
ADD COLUMN subject_referred_status_combo    VARCHAR(255),
ADD COLUMN subject_referred_status_reason   VARCHAR(255),
ADD COLUMN subject_referred_status_comment  VARCHAR(255),
ADD COLUMN protocol_key                     VARCHAR(255);

CREATE OR REPLACE FUNCTION adrc.UPDATE_PROTOCOL_STATUS(
    param_subject_id DOUBLE PRECISION,
    param_protocol_id DOUBLE PRECISION,
    param_subject_referred_status_combo VARCHAR(255),
    param_subject_referred_status_date DATE
) RETURNS VOID AS $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM adrc.tbl_subject_referred
        WHERE 
            protocol_id = param_protocol_id AND
            subject_id = param_subject_id
    ) THEN
        INSERT INTO adrc.tbl_subject_referred (
            subject_id,
            protocol_id,
            subject_referred_status_combo,
            subject_referred_status_date
        ) VALUES (
            param_subject_id,
            param_protocol_id,
            param_subject_referred_status_combo,
            param_subject_referred_status_date
        );
    END IF;
END;
$$ LANGUAGE plpgsql;
