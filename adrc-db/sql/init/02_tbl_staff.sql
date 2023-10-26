CREATE TABLE IF NOT EXISTS adrc.tbl_staff (
    id              INT             PRIMARY KEY AUTO_INCREMENT,
    create_date     DATETIME        DEFAULT     CURRENT_TIMESTAMP
                                    ON UPDATE   CURRENT_TIMESTAMP,
    create_by       VARCHAR(255)    DEFAULT "",
    first_name      VARCHAR(255)    NOT NULL,
    middle_name     VARCHAR(255)    DEFAULT "",
    last_name       VARCHAR(255)    NOT NULL,
    organization    VARCHAR(255),
    department      VARCHAR(255),
    tel_primary     VARCHAR(10),
    fax_primary     VARCHAR(10)
);
