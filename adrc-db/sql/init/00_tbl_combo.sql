-- combo table definitions
CREATE TABLE IF NOT EXISTS adrc.combo_referred_status (
    id INT PRIMARY KEY AUTO_INCREMENT,
    enum VARCHAR(255) UNIQUE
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
("ScreenFail");

CREATE TABLE IF NOT EXISTS adrc.combo_referral_src (
    id INT PRIMARY KEY AUTO_INCREMENT,
    enum VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_referral_src
(enum)
VALUES
("Health Care Provider"),
(
    "Health Association (e.g., Alzheimer's Association, Alzheimer's San Diego, Southern Caregiver Resource Center)"
),
("ADRC Media (e.g. Website, Social Media, Newsletter, Ad)"),
("non-ADRC Media (e.g. TV, newspaper, radio)"),
(
    "Community Event (e.g., Memory Screening Day, Health Fair, Education Program)"
),
("ADRC Paricipant"),
("Promotores"),
("Other Research Study"),
("Refresh Outreach"),
("Other"),
("Resource Referral Request");

CREATE TABLE IF NOT EXISTS adrc.combo_facilitating_program (
    id INT PRIMARY KEY AUTO_INCREMENT,
    enum VARCHAR(255) UNIQUE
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
("UCSD Memory Clinic");

CREATE TABLE IF NOT EXISTS adrc.combo_protocol_status (
    id INT PRIMARY KEY AUTO_INCREMENT,
    enum VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_protocol_status
(enum)
VALUES
("Active"),
("Closed"),
("Pending");

CREATE TABLE IF NOT EXISTS adrc.combo_subject_language (
    id INT PRIMARY KEY AUTO_INCREMENT,
    enum VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_subject_language
(enum)
VALUES
("English Only"),
("Spanish Only"),
("Bilingual (English + Spanish)");

CREATE TABLE IF NOT EXISTS adrc.combo_scanner_type (
    id INT PRIMARY KEY AUTO_INCREMENT,
    enum VARCHAR(255) UNIQUE
);
INSERT IGNORE INTO adrc.combo_scanner_type
(enum)
VALUES
("1.5"),
("3T");

CREATE TABLE IF NOT EXISTS adrc.combo_funding_src (
    id INT PRIMARY KEY AUTO_INCREMENT,
    enum VARCHAR(255) UNIQUE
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
("Vivoryon Therapeutics");
