-- combo table definitions

-- table definition
CREATE TABLE IF NOT EXISTS adrc.tbl_subject_referred (
    id                              INT             PRIMARY KEY AUTO_INCREMENT,
    create_date                     DATETIME        DEFAULT     CURRENT_TIMESTAMP
                                                    ON UPDATE   CURRENT_TIMESTAMP,
    create_by                       VARCHAR(255)    DEFAULT "",
    subject_id                      INT,
    protocol_id                     INT,
    protocol_key                    VARCHAR(255),
    subject_referred_status_id      INT,
    subject_referred_status_date    DATE,
    subject_referred_status_reason  VARCHAR(255),
    subject_referred_status_comment VARCHAR(255),
    -- constraints
    FOREIGN KEY (subject_id)                    REFERENCES adrc.tbl_subject(id)
                                                ON UPDATE  CASCADE,
    FOREIGN KEY (protocol_id)                   REFERENCES adrc.tbl_protocol(id)
                                                ON UPDATE  CASCADE,
    FOREIGN KEY (subject_referred_status_id)    REFERENCES adrc.combo_referred_status(id)
                                                ON UPDATE  CASCADE
);