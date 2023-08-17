CREATE TABLE IF NOT EXISTS tbl_subject (
    subj_rec_id INT AUTO_INCREMENT PRIMARY KEY,
    create_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    create_by VARCHAR(50),
    regtry_id INT,
    subject_fname VARCHAR(50) NOT NULL,
    subject_mname VARCHAR(50),
    subject_lname VARCHAR(50) NOT NULL,
    subject_initial VARCHAR(4) GENERATED ALWAYS AS (
        CONCAT_WS(
            ', ',
            LEFT(subject_fname, 1),
            LEFT(subject_mname, 1),
            LEFT(subject_lname, 1)
        )
    ),
    UNIQUE (subject_fname, subject_lname)
)