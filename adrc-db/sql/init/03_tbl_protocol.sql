CREATE TABLE IF NOT EXISTS adrc.tbl_protocol (
    id                          INT             PRIMARY KEY AUTO_INCREMENT,
    create_date                 DATETIME        DEFAULT     CURRENT_TIMESTAMP
                                                ON UPDATE   CURRENT_TIMESTAMP,
    create_by                   VARCHAR(255)    DEFAULT "",
    status_id                   INT,
    start_date                  DATE,
    end_date                    DATE,
    title                       VARCHAR(255),
    abbreviation                VARCHAR(255),
    description                 TEXT,
    primary_investigator_id     INT,
    secondary_investigator_id   INT,
    funding_src_id              INT,
    funding_start_date          DATE,
    funding_end_date            DATE,
    grant_key                   VARCHAR(255),
    ucsd_IRB_key                VARCHAR(255),
    ucsd_IRB_initial_approval_date  DATE,
    ucsd_IRB_current_approval_date  DATE,
    ucsd_IRB_expire_date            DATE,
    enrollment_start_date           DATE,
    enrollment_end_date             DATE,
    assigned_subjects_count         INT,
    adrc_enroll_is_necessary        BIT(1),
    subject_lang_english        BIT(1),
    subject_lang_spanish        BIT(1),
    subject_lang_bilingual      BIT(1),
    UNIQUE  (title),
    FOREIGN KEY (primary_investigator_id)   REFERENCES  adrc.tbl_staff(id)
                                            ON UPDATE   CASCADE,
    FOREIGN KEY (secondary_investigator_id) REFERENCES  adrc.tbl_staff(id)
                                            ON UPDATE   CASCADE,
    FOREIGN KEY (status_id)                 REFERENCES  adrc.combo_protocol_status(id)
                                            ON UPDATE   CASCADE,
    FOREIGN KEY (funding_src_id)            REFERENCES  adrc.combo_funding_src(id)
                                            ON UPDATE   CASCADE
)
