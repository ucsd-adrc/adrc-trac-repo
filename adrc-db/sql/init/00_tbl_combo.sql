CREATE TABLE IF NOT EXISTS adrc.combo_staff_type(
    id      INT             PRIMARY KEY AUTO_INCREMENT,  
    enum    VARCHAR(255)    UNIQUE
);
INSERT IGNORE INTO adrc.combo_staff_type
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



CREATE TABLE IF NOT EXISTS adrc.combo_USPS_state_abbrev(
    id      INT             PRIMARY KEY AUTO_INCREMENT,
    state   VARCHAR(255)    UNIQUE,
    abbrev  VARCHAR(2)      UNIQUE
);

INSERT IGNORE INTO adrc.combo_USPS_state_abbrev
    (state,abbrev)

VALUES
    ("ALABAMA", "AL"),
    ("ALASKA", "AK"),
    ("AMERICAN SAMOA", "AS"),
    ("ARIZONA", "AZ"),
    ("ARKANSAS", "AR"),
    ("CALIFORNIA", "CA"),
    ("COLORADO", "CO"),
    ("CONNECTICUT", "CT"),
    ("DELAWARE", "DE"),
    ("DISTRICT OF COLUMBIA", "DC"),
    ("FEDERATED STATES OF MICRONESIA", "FM"),
    ("FLORIDA", "FL"),
    ("GEORGIA", "GA"),
    ("GUAM", "GU"),
    ("HAWAII", "HI"),
    ("IDAHO", "ID"),
    ("ILLINOIS", "IL"),
    ("INDIANA", "IN"),
    ("IOWA", "IA"),
    ("KANSAS", "KS"),
    ("KENTUCKY", "KY"),
    ("LOUISIANA", "LA"),
    ("MAINE", "ME"),
    ("MARSHALL ISLANDS", "MH"),
    ("MARYLAND", "MD"),
    ("MASSACHUSETTS", "MA"),
    ("MICHIGAN", "MI"),
    ("MINNESOTA", "MN"),
    ("MISSISSIPPI", "MS"),
    ("MISSOURI", "MO"),
    ("MONTANA", "MT"),
    ("NEBRASKA", "NE"),
    ("NEVADA", "NV"),
    ("NEW HAMPSHIRE", "NH"),
    ("NEW JERSEY", "NJ"),
    ("NEW MEXICO", "NM"),
    ("NEW YORK", "NY"),
    ("NORTH CAROLINA", "NC"),
    ("NORTH DAKOTA", "ND"),
    ("NORTHERN MARIANA", "MP"),
    ("OHIO", "OH"),
    ("OKLAHOMA", "OK"),
    ("OREGON", "OR"),
    ("PALAU", "PW"),
    ("PENNSYLVANIA", "PA"),
    ("PUERTO RICO", "PR"),
    ("RHODE ISLAND", "RI"),
    ("SOUTH CAROLINA", "SC"),
    ("SOUTH DAKOTA", "SD"),
    ("TENNESSEE", "TN"),
    ("TEXAS", "TX"),
    ("UTAH", "UT"),
    ("VERMONT", "VT"),
    ("VIRGIN ISLANDS", "VI"),
    ("VIRGINIA", "VA"),
    ("WASHINGTON", "WA"),
    ("WEST VIRGINIA", "WV"),
    ("WISCONSIN", "WI"),
    ("WYOMING", "WY"),
    ("Armed Forces Africa", "AE"),
    ("Armed Forces America","AA"),
    ("Armed Forces Canada","AE"),
    ("Armed Forces Europe","AE"),
    ("Armed Forces Middle East","AE"),
    ("Armed Forces Pacific","AP")
;




CREATE TABLE IF NOT EXISTS adrc.combo_staff_location (
    id   INT    PRIMARY KEY AUTO_INCREMENT,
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
    ('C129', '200', 'Social Work', 0),
    ('C129', '201', 'Clinical Trial', 0),
    ('C129', '202', 'Psychometry', 0),
    ('C129', '203', 'Psychometry', 0),
    ('C129', '204', 'Psychometry', 0),
    ('C129', '205', 'Exam Room', 0),
    ('C129', '206', 'Exam Room', 0),
    ('C129', '207', 'IT Server Room', 0),
    ('C129', '208', '', 0),
    ('C129', '209', '', 0),
    ('C129', '210', '', 0),
    ('C129', '211', 'Exam Room', 0),
    ('C129', '212', 'File Room #1', 0),
    ('C129', '213', 'Exam Room', 0),
    ('C129', '214', '', 0),
    ('C129', '215', 'File Room #2', 0),
    ('C129', '216', 'Lab #1', 0),
    ('C129', '217', 'Exam Room', 0),
    ('C129', '218', 'Conference Room', 0),
    ('C129', '219', 'Social Work', 0),
    ('C129', '220', 'Storage', 0),
    ('C129', '221', '', 0),
    ('C129', '222', '', 0),
    ('C129', '300', '', 0),
    ('C129', '301', '', 0),
    ('C129', '302', '', 0),
    ('C129', '303', '', 0),
    ('C129', '304', '', 0),
    ('C129', '305', '', 0),
    ('C129', 'P #1', 'Public - Kitchen', 0),
    ('C129', 'P #2', 'Public - Near 210', 0),
    ('C129', 'P #3', 'Public - Near 300', 0),
    ('C129', 'P #4', 'Public - Near 216', 0),
    ('C129', '101', '', 0),
    ('C129', '102', '', 0),
    ('C129', '103', '', 0),
    ('C129', '104', '', 0),
    ('C129', '105', '', 0),
    ('C119', 'P #1', 'Public - Common Area', 0),
    ('B109', '101', 'Conference Room', 0),
    ('B109', '102', '', 0),
    ('B109', '103', '', 0),
    ('B109', '104', '', 0),
    ('B109', '105', '', 0),
    ('B109', '106', '', 0),
    ('Home', 'Home', 'Home', 0),
    ('C129', 'L #1', 'Lobby - Front Entrance', 0),
    ('C212', 'HML', 'HML', 0)
;
