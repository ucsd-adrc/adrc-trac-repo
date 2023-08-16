CREATE TABLE IF NOT EXISTS tbl_staff (
    staff_rec_id INT AUTO_INCREMENT NOT NULL,
    create_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    author VARCHAR(50),
    inactive_date DATE,
    staff_type_rec_id INT,
    location_rec_id INT,
    staff_url URL,
    staff_bio TEXT,
    PRIMARY KEY (`staff_rec_id`)
)