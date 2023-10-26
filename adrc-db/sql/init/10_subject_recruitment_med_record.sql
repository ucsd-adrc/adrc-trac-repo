
-- "auxiliary" table definitions
CREATE TABLE IF NOT EXISTS adrc.tbl_recruitment_med_record (
    id              INT             PRIMARY KEY AUTO_INCREMENT,
    create_date     DATETIME        DEFAULT     CURRENT_TIMESTAMP
                                    ON UPDATE   CURRENT_TIMESTAMP,
    create_by       VARCHAR(255)    DEFAULT "",
    subject_id      INT,
    staff_id        INT,
    request_date    DATETIME,
    response_date   DATETIME,
    request_note    TEXT,
    request_sent    BIT(1)      DEFAULT 0,
    packet_mailed_date_1                            DATETIME,
    packet_mailed_date_2                            DATETIME,
    signed_auth_received                            DATETIME,
    perm_provide_enrollment_status_receive_date     DATETIME,
    enrollment_status_send_date                     DATETIME,
    FOREIGN KEY (staff_id)      REFERENCES  tbl_staff(id)
                                ON DELETE   CASCADE
                                ON UPDATE   CASCADE,
    FOREIGN KEY (subject_id)    REFERENCES  tbl_subject(id)
                                ON DELETE   CASCADE
                                ON UPDATE   CASCADE
);


