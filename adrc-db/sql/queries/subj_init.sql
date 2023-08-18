CREATE TABLE IF NOT EXISTS tbl_subject (
    id INT AUTO_INCREMENT PRIMARY KEY,
    create_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    create_by VARCHAR(50),
    regtry_id INT,
    first_name VARCHAR(50) NOT NULL,
    middle_name VARCHAR(50),
    last_name VARCHAR(50) NOT NULL,
    initial VARCHAR(4) GENERATED ALWAYS AS (
        CONCAT_WS(
            ', ',
            LEFT(first_name, 1),
            LEFT(middle_name, 1),
            LEFT(last_name, 1)
        )
    ),
    UNIQUE (first_name, last_name)
)