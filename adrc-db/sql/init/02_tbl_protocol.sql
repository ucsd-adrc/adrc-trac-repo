-- combo table definitions
CREATE TABLE IF NOT EXISTS adrc.combo_protocol_status (
    id      INT         PRIMARY KEY AUTO_INCREMENT,
    enum    VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_protocol_status 
    (enum)
VALUES
	("Active"),
	("Closed"),
	("Pending")
;

CREATE TABLE IF NOT EXISTS adrc.combo_subject_language (
    id      INT         PRIMARY KEY AUTO_INCREMENT,
    enum    VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_subject_language
    (enum)
VALUES
	("English Only"),
	("Spanish Only"),
	("Bilingual (English + Spanish)")
;

CREATE TABLE IF NOT EXISTS adrc.combo_scanner_type (
    id      INT         PRIMARY KEY AUTO_INCREMENT,
    enum    VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_scanner_type
    (enum)
VALUES
	("1.5"),
	("3T")
;

CREATE TABLE IF NOT EXISTS adrc.combo_funding_src (
    id      INT         PRIMARY KEY AUTO_INCREMENT,
    enum    VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_funding_src
    (enum)
VALUES
	("ADCS"),
	("ADRC pilot"),
	("ADRC Pilot Award"),
	("Alzheimer's Association"),
	("Avanir pharma"),
	("CHIME grant"),
	("CIRM"),
	("K24 grant"),
	("Merck"),
	("MJFF"),
	("NIA"),
	("NIA R01"),
	("NIARO1"),
	("NIH"),
	("NIH-NIA"),
	("NIH/ADCS"),
	("NIH/NIA"),
	("NIH/NIDCD"),
	("NIMH"),
	("NINDS"),
	("NINDS-Cleveland clinic"),
	("private donor"),
	("siddell kagan foundation"),
	("state of CA Public Health"),
	("Teva Pharmaceuticals"),
	("UCSD CTRI"),
	("UCSD MEG Center RADMEG1"),
	("UCSD-LJI Program in Immunology Grant"),
	("UCSF"),
	("VA Clinical Science R&D"),
	("VA Merit"),
	("VERASCI"),
	("Veterans Affairs"),
	("Vivoryon Therapeutics")
;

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
    -- protocol.protocol_data.subject_type info
    subject_dx_normal           BIT(1),
    subject_dx_mci              BIT(1),
    subject_dx_ad               BIT(1),
    subject_dx_dlb              BIT(1),
    subject_dx_pdd              BIT(1),
    subject_dx_ftd              BIT(1),
    subject_dx_pdmci            BIT(1),
    subject_dx_psp              BIT(1),
    subject_dx_cbd              BIT(1),
    subject_age_min             INT,
    subject_age_max             INT,
    subject_moca_min            INT,
    subject_moca_max            INT,
    subject_mmse_min            INT,
    subject_mmse_max            INT,
    -- subject_language_id         INT,
    subject_lang_english        BIT(1),
    subject_lang_spanish        BIT(1),
    subject_lang_bilingual      BIT(1),
    -- protocol.protocol_data.study_procedure info
    scanner_type_id             INT,
    scanner_location            VARCHAR(255),
    require_blood_work          BIT(1),
    require_mri                 BIT(1),
    require_neuropsych_testing  BIT(1),
    require_lumbar_puncture     BIT(1),
    require_pet_tau             BIT(1),
    require_pet_amyloid         BIT(1),
    require_skin_biopsy         BIT(1),
    require_brain_autopsy       BIT(1),
    require_other               BIT(1),
    require_other_note          VARCHAR(255),
    UNIQUE  (title),
    FOREIGN KEY (primary_investigator_id)   REFERENCES  adrc.tbl_staff(id)
                                            ON UPDATE   CASCADE,
    FOREIGN KEY (secondary_investigator_id) REFERENCES  adrc.tbl_staff(id)
                                            ON UPDATE   CASCADE,
    FOREIGN KEY (status_id)                 REFERENCES  adrc.combo_protocol_status(id)
                                            ON UPDATE   CASCADE,
    FOREIGN KEY (scanner_type_id)           REFERENCES  adrc.combo_scanner_type(id)
                                            ON UPDATE   CASCADE,
    FOREIGN KEY (funding_src_id)            REFERENCES  adrc.combo_funding_src(id)
                                            ON UPDATE   CASCADE
    -- FOREIGN KEY (subject_language_id)       REFERENCES  adrc.combo_subject_language
    --                                         ON UPDATE   CASCADE,
)