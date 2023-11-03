CREATE TABLE IF NOT EXISTS adrc.Tbl_ComboDx (
    Dx_Description      VARCHAR(255)         UNIQUE,
    Dx_Code             INT
);
INSERT IGNORE INTO adrc.Tbl_ComboDx 
    (Dx_Description, Dx_Code)
VALUES
    ('Prob AD', 1),
    ('CBDG', 4),
    ('Posterior Cortical Atrophy', 5),
    ('FTD', 7),
    ('LBD', 8),
    ('PD', 9),
    ('PPA', 10),
    ('Vascular Dementia', 11),
    ('Dementia (unspecified)', 13),
    ('MCI', 14),
    ('Possible Decline', 15),
    ('Likely Decline', 17),
    ('Depression', 20),
    ('Normal', 21),
    ('Other', 22),
    ('Downs Syndrome', 23)
;

CREATE TABLE IF NOT EXISTS adrc.tbl_combodx_source (
    clinical_impression_source  VARCHAR(255)    UNIQUE
);
INSERT IGNORE INTO adrc.tbl_combodx_source 
    (clinical_impression_source)
VALUES
    ('Interviewer Impression'),
    ('MAP Evaluation'),
    ('Memory Screening Day-General'),
    ('Memory Screening Day-PD'),
    ('Memory Screening Day-SMART'),
    ('Memory Screening Day-Spanish'),
    ('Outside Medical Records'),
;

CREATE TABLE IF NOT EXISTS adrc.combo_subject_screen_category (
    subject_screen_category_rec_id      INT,
    subject_screen_category             VARCHAR(255)   UNIQUE
);
INSERT IGNORE INTO adrc.combo_subject_screen_category 
    (subject_screen_category)
VALUES
    (1, 'NN'),
    (2, 'NY'),
    (3, 'YN'),
    (4, 'YY'),
;

CREATE TABLE IF NOT EXISTS adrc.combo_yes_no (
    id          INT             PRIMARY KEY AUTO_INCREMENT,
    enum        VARCHAR(255)    UNIQUE       
)
INSERT IGNORE INTO adrc.combo_yes_no 
    (enum)
VALUES
    ('No'),
    ('Yes')
;

CREATE TABLE IF NOT EXISTS adrc.table_subject_cognitive (
    id                                      INT             PRIMARY KEY AUTO_INCREMENT,
    create_date                             DATETIME        DEFAULT     CURRENT_TIMESTAMP
                                                                ON UPDATE CURRENT_TIMESTAMP,
    create_by                               VARCHAR(255)    DEFAULT "",
    contact_memory_prob_onset_yr            VARCHAR(255),
    contact_dx                              VARCHAR(255)    REFERENCES adrc.Tbl_ComboDx
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    contact_diagnosis_date                  VARCHAR(255),
    contact_dx_source                       VARCHAR(255)    REFERENCES adrc.tbl_combodx_source
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_brainscan                            VARCHAR(255),   -- not sure values for hardcoded combo list
    ms_brainscan_type                       VARCHAR(255),   -- not sure values for hardcoded combo list
    ms_brainscan_date                       VARCHAR(255),
    cont_MemProb_desc                       TEXT,
    mmse                                    INT,
    mmse_date                               DATETIME,
    mmse_comment                            VARCHAR(255),
    MoCA                                    INT,
    MoCAdate                                DATETIME,
    moca_comment                            VARCHAR(255),
    drs                                     INT,
    drs_date                                DATETIME,
    drs_comment                             VARCHAR(255),
    ms_day_date                             VARCHAR(255),
    ms_day_category                         VARCHAR(255)    REFERENCES adrc.combo_subject_screen_category
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_wms_r_immediate_recall_A         VARCHAR(255),
    ms_day_wms_r_delayed_recall_A           VARCHAR(255),
    MoCA_visual                             INT,
    MoCA_naming                             INT,
    MoCA_digit                              INT,
    MoCA_vigilance                          INT,
    MoCA_subtract                           INT,
    MoCA_repetition                         INT,
    MoCA_fluency                            INT,
    MoCA_abstract                           INT,
    MoCA_recall                             INT,
    MoCA_recall_cue_cat                     INT,
    MoCA_recall_cue_choice                  INT,
    MoCA_orient                             INT,
    -- hard coded combo list (YES, NO); use instead of combo_yes_no? 
    ms_day_self_assess_q1b                  VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q2b                  VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q3b                  VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q4b                  VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q5b                  VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q6b                  VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q7                   VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q8                   VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q9                   VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,
    ms_day_self_assess_q10                  INT,
    ms_day_self_assess_q11                  VARCHAR(255),   -- not sure values for hardcoded combo list
    contact_memory_prob                     VARCHAR(255)    REFERENCES adrc.combo_yes_no
                                                                ON UPDATE CASCADE ON DELETE CASCADE,,
    CERAD_Trial1                            INT,
    CERAD_Trial2                            VARCHAR(255),
    CERAD_Trial3                            INT,
    CERAD_Delay                             INT,
    CERAD_Recog                             INT,
    ms_day_mmse                             INT
);

ALTER TABLE adrc.table_subject_cognitive
    OWNER TO "adrc-admin";
