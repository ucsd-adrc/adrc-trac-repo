ALTER TABLE adrc.tbl_subject_referred
ADD COLUMN referral_source_combo                        VARCHAR(255),
ADD COLUMN subject_referred_status_date                 DATE,
ADD COLUMN subject_referred_status_combo                VARCHAR(255),
ADD COLUMN subject_referred_status_reason               VARCHAR(255),
ADD COLUMN subject_referred_status_comment              VARCHAR(255),
ADD COLUMN protocol_key                                 VARCHAR(255),
ADD COLUMN refnotes                                     VARCHAR(255);