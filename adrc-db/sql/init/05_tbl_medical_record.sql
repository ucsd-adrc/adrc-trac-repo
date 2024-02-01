CREATE TABLE adrc.tbl_medical_record
(
    organization    VARCHAR(255),
    mr_tel          VARCHAR(255),
    mr_fax          VARCHAR(255)
);

ALTER TABLE adrc.tbl_medical_record
    OWNER TO "adrc-admin";