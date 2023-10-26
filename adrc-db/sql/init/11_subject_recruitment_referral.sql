CREATE TABLE IF NOT EXISTS adrc.tbl_recruitment_referral (
    id                          INT         PRIMARY KEY AUTO_INCREMENT, 
    exclude_all_protocols       BIT(1)      DEFAULT 0,
    exclude_all_date            DATETIME,
    exclude_all_reason          TEXT,
    referral_source_id          INT,
    referral_is_nonprof         BIT(1)      DEFAULT 0,
    facilitating_program_id     INT,
    initial_contact_date        DATETIME,
    referral_comments           TEXT,
    comments                    TEXT,
    subject_id                  INT,
    FOREIGN KEY(subject_id) REFERENCES adrc.tbl_subject(id) ON UPDATE CASCADE,
    FOREIGN KEY(referral_source_id) REFERENCES adrc.combo_referral_src(id) ON UPDATE CASCADE,
    FOREIGN KEY(facilitating_program_id) REFERENCES adrc.combo_facilitating_program(id) ON UPDATE CASCADE
);
