CREATE TABLE IF NOT EXISTS adrc.tbl_subject (
    id          INT             PRIMARY KEY AUTO_INCREMENT,
    create_date DATETIME        DEFAULT     CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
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
    -- constraints
    UNIQUE      (first_name, last_name)
);

