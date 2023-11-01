-- combo table definitions
CREATE TABLE IF NOT EXISTS adrc.combo_referred_status (
    id      INT         PRIMARY KEY AUTO_INCREMENT,
    enum    VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_referred_status 
    (enum)
VALUES
	("Accepted"),
	("Pending"),
	("Excluded"),
	("Declined"),
	("Referred"),
	("Enrolled"),
	("Unknown"),
	("Completed"),
	("Scheduled"),
	("ScreenFail")
;

CREATE TABLE IF NOT EXISTS adrc.combo_referral_src (
    id      INT             PRIMARY KEY AUTO_INCREMENT,
    enum    VARCHAR(255)    UNIQUE
);
INSERT IGNORE INTO adrc.combo_referral_src 
    (enum)
VALUES
    ("Health Care Provider"),
    ("Health Association (e.g., Alzheimer's Association, Alzheimer's San Diego, Southern Caregiver Resource Center)"),
    ("ADRC Media (e.g. Website, Social Media, Newsletter, Ad)"),
    ("non-ADRC Media (e.g. TV, newspaper, radio)"),
    ("Community Event (e.g., Memory Screening Day, Health Fair, Education Program)"),
    ("ADRC Paricipant"),
    ("Promotores"),
    ("Other Research Study"),
    ("Refresh Outreach"),
    ("Other"),
    ("Resource Referral Request")
;

CREATE TABLE IF NOT EXISTS adrc.combo_facilitating_program (
    id      INT             PRIMARY KEY AUTO_INCREMENT,
    enum    VARCHAR(255)     UNIQUE
);
INSERT IGNORE INTO adrc.combo_facilitating_program 
    (enum)
VALUES
    ("Meet and Greet"),
    ("QOL-activity program"),
    ("QOL-support group"),
    ("Memory Screening - La Jolla"),
    ("Memory Screening - Off Site"),
    ("SMART"),
    ("MAP"),
    ("UCSD Memory Clinic")
;


CREATE TABLE IF NOT EXISTS adrc.combo_staff_location (
    id          INT          PRIMARY KEY AUTO_INCREMENT,
    suite       VARCHAR(255),
    room        VARCHAR(255),
    description VARCHAR(255),
    sort_order  INT,
    UNIQUE(suite, room)
);
INSERT IGNORE INTO adrc.combo_staff_location
    (suite, room, description, sort_order)
VALUES
    ('C129', 'Reception', 'Front Desk', 0),
    -- etc. for the other 49 rows


CREATE TABLE IF NOT EXISTS adrc.combo_USPS_state_abbrev(
    id      INT             PRIMARY KEY AUTO_INCREMENT,
    enum    VARCHAR(255)    UNIQUE
);
INSERT IGNORE INTO adrc.combo_facilitating_program 
    (enum)
VALUES
    ("AL"),
    ("AK"),
    ("AS"),
    ("AZ"),
    ("AR"),
    ("CA"),
    ("CO"),
    ("CT"),
    ("DE"),
    ("DC"),
    ("FM"),
    ("FL"),
    ("GA"),
    ("GU"),
    ("HI"),
    ("ID"),
    ("IL"),
    ("IN"),
    ("IA"),
    ("KS"),
    ("KY"),
    ("LA"),
    ("ME"),
    ("MH"),
    ("MD"),
    ("MA"),
    ("MI"),
    ("MN"),
    ("MS"),
    ("MO"),
    ("MT"),
    ("NE"),
    ("NV"),
    ("NH"),
    ("NJ"),
    ("NM"),
    ("NY"),
    ("NC"),
    ("ND"),
    ("MP"),
    ("OH"),
    ("OK"),
    ("OR"),
    ("PW"),
    ("PA"),
    ("PR"),
    ("RI"),
    ("SC"),
    ("SD"),
    ("TN"),
    ("TX"),
    ("UT"),
    ("VT"),
    ("VI"),
    ("VA"),
    ("WA"),
    ("WV"),
    ("WI"),
    ("WY"),
    ("AE"),
    ("AA"),
    ("AE"),
    ("AE"),
    ("AE"),
    ("AP")
;


CREATE TABLE IF NOT EXISTS adrc.combo_staff_type(
    id      INT             PRIMARY KEY AUTO_INCREMENT,  
    enum    VARCHAR(255)    UNIQUE
);
INSERT IGNORE INTO adrc.combo_facilitating_program 
    (enum)
VALUES
    ("Unknown"),
    ("ADRC-Staff"),
    ("ADRC-Student"),
    ("Non-ADRC"),
    ("Diener"),
    ("Consultant"),
    ("Promatora"),
    ("Community Partner"),
    ("ADRC-Related P.I")
;



-- "main" table definitions
CREATE TABLE IF NOT EXISTS adrc.tbl_subject (
    id          INT             PRIMARY KEY AUTO_INCREMENT,
    create_date DATETIME        DEFAULT     CURRENT_TIMESTAMP
                                ON UPDATE   CURRENT_TIMESTAMP,
    create_by   VARCHAR(255)    DEFAULT "",
    regtry_id   INT             UNIQUE,
    first_name  VARCHAR(255)    NOT NULL,
    middle_name VARCHAR(255)    DEFAULT "",
    last_name   VARCHAR(255)    NOT NULL,
    initials    VARCHAR(3)      GENERATED ALWAYS AS (
        CONCAT(
            LEFT(first_name, 1),
            LEFT(middle_name, 1),
            LEFT(last_name, 1)
        )
    ),
    -- recruitment.referral_src info
    recruitment_exclude_all_protocols       BIT(1)      DEFAULT 0,
    recruitment_exclude_all_date            DATETIME,
    recruitment_exclude_all_reason          TEXT,
    recruitment_referral_source_id          INT,
    recruitment_referral_is_nonprof         BIT(1)      DEFAULT 0,
    recruitment_facilitating_program_id     INT,
    recruitment_initial_contact_date        DATETIME,
    recruitment_referral_comments           TEXT,
    recruitment_comments                    TEXT,
    -- recruitment.med_rec info
    recruitment_packet_mailed_date_1                            DATETIME,
    recruitment_packet_mailed_date_2                            DATETIME,
    recruitment_signed_auth_received                            DATETIME,
    recruitment_perm_provide_enrollment_status_receive_date     DATETIME,
    recruitment_enrollment_status_send_date                     DATETIME,
    -- constraints
    UNIQUE      (first_name, last_name),
    FOREIGN KEY (recruitment_referral_source_id)        REFERENCES  adrc.combo_referral_src(id)
                                                        ON UPDATE   CASCADE,
    FOREIGN KEY (recruitment_facilitating_program_id)   REFERENCES  adrc.combo_facilitating_program(id)
                                                        ON UPDATE   CASCADE
);

-- Trigger to conditionally auto_increment the regtry_id if attempted to be set
-- DELIMITER $$
-- DROP TRIGGER IF EXISTS  adrc.adrc_id_trigger;
-- CREATE TRIGGER          adrc.adrc_id_trigger
--     BEFORE INSERT ON    adrc.tbl_subject
--     FOR EACH ROW BEGIN
--     SET NEW.regtry_id = (
--         SELECT IF(
--             NEW.regtry_id != 0,
--             IFNULL(MAX(regtry_id), 0) + 1,
--             0
--         )
--         FROM adrc.tbl_subject
--     );
--     END; $$
-- DELIMITE ;

-- The following trigger was created as part of an attempt to keep the ADRC and
-- Subject Record ID "Continuous" since the default behavior of AUTO_INCREMENT
-- does not guarantee values will stay continuous.
-- Generally having such triggers for IDs is warned against 
/*
DELIMITER $$
DROP TRIGGER IF EXISTS id_insert_trigger;
CREATE TRIGGER id_insert_trigger
    BEFORE INSERT ON tbl_subject 
    FOR EACH ROW BEGIN 
    IF NEW.adrc = TRUE THEN
        SET NEW.regtry_id = (
            SELECT IF(
                MIN(regtry_id) > 1 OR MIN(regtry_id) IS NULL,
                1,
                (
                    SELECT MIN(regtry_id+1)
                    FROM tbl_subject 
                    WHERE (regtry_id+1) NOT IN (SELECT COALESCE(regtry_id,0) FROM tbl_subject)
                )
            ) as nextID
            FROM tbl_subject
        );
    END IF;

    SET NEW.subject_id = (
        SELECT IF(
            MIN(subject_id) > 1 OR MIN(subject_id) is NULL, 
            1, 
            (
                SELECT IFNULL(MIN(subject_id + 1), 1)
                FROM tbl_subject 
                WHERE (subject_id+1) NOT IN (SELECT subject_id FROM tbl_subject)
            )
        ) 
        FROM tbl_subject 
    );
    END; $$
DELIMITER $$
**/

CREATE TABLE IF NOT EXISTS adrc.tbl_staff (
    id                  INT             PRIMARY KEY AUTO_INCREMENT,
    create_date         DATETIME        DEFAULT     CURRENT_TIMESTAMP
                                        ON UPDATE   CURRENT_TIMESTAMP,
    create_by           VARCHAR(255)    DEFAULT "",
    is_active           BOOLEAN,
    inactive_date       DATE,
    has_physician       BOOLEAN         DEFAULT 0,
    is_from_ucsd        BOOLEAN         DEFAULT 0,
    is_from_adrc        BOOLEAN         DEFAULT 0,
    is_promatora        BOOLEAN         DEFAULT 0,
    staff_type_id       INT,          
    staff_location_id   INT,
    staff_url           VARCHAR(255),    
    first_name          VARCHAR(255)    NOT NULL,
    middle_name         VARCHAR(255)    DEFAULT "",
    last_name           VARCHAR(255)    NOT NULL,
    credentials         VARCHAR(255)    DEFAULT "",
    organization        VARCHAR(255),
    department          VARCHAR(255),
    medical_group       VARCHAR(255),
    outreach_speciality VARCHAR(255),
    ucsd_mail_code      VARCHAR(255),
    email_primary       VARCHAR(255),
    email_alternate     VARCHAR(255),
    tel_primary         VARCHAR(255), /* Not sure if this should be changed to 255 */
    tel_primary_ext     VARCHAR(255), 
    fax_primary         VARCHAR(255),
    fax_primary_note    VARCHAR(255),
    address1_street1    VARCHAR(255),
    address1_street2    VARCHAR(255),
    address1_city       VARCHAR(255),
    address1_state      VARCHAR(255),
    address1_zip        VARCHAR(255),
    outreach_visit_date DATE,
    visit_notes         VARCHAR(255)

    -- constraints 
    -- FOREIGN KEY (staff_type_id)         REFERENCES combo_staff_type(id) 
    -- FOREIGN KEY (staff_location_id)     REFERENCES combo_staff_location(id) 

    -- staff_address1_state references combo_USPS_state_abbrev but since it's 
    -- a varchar, i'm not sure how to pass in an id into the combo table

);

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
    FOREIGN KEY (staff_id)      REFERENCES  tbl_staff(id)
                                ON DELETE   CASCADE
                                ON UPDATE   CASCADE,
    FOREIGN KEY (subject_id)    REFERENCES  tbl_subject(id)
                                ON DELETE   CASCADE
                                ON UPDATE   CASCADE
);