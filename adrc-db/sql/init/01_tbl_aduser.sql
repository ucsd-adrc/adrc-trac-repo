CREATE TABLE adrc.tbl_aduser
(
    aduser                  VARCHAR(255) PRIMARY KEY,
    auth_level              VARCHAR(255) CHECK (auth_level IN ('affiliate', 'staff', 'admin', NULL)),
    authorized_protocol_ids INT[]
);

ALTER TABLE adrc.tbl_aduser
    OWNER TO "adrc-admin";