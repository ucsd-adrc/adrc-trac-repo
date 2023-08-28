CREATE DATABASE IF NOT EXISTS test;
GRANT ALL ON `test`.* TO 'adrc-user'@'%';

CREATE TABLE IF NOT EXISTS test.enum_referred_status        LIKE adrc.enum_referred_status;
CREATE TABLE IF NOT EXISTS test.enum_referral_src           LIKE adrc.enum_referral_src;
CREATE TABLE IF NOT EXISTS test.enum_facilitating_program   LIKE adrc.enum_facilitating_program;

CREATE TABLE IF NOT EXISTS test.tbl_subject                 LIKE adrc.tbl_subject;
CREATE TABLE IF NOT EXISTS test.tbl_staff                   LIKE adrc.tbl_staff;

CREATE TABLE IF NOT EXISTS test.tbl_recruitment_med_record  LIKE adrc.tbl_recruitment_med_record;

-- Trigger to conditionally auto_increment the regtry_id if attempted to be set
DELIMITER $$
DROP TRIGGER IF EXISTS test.adrc_id_trigger;
CREATE TRIGGER test.adrc_id_trigger
    BEFORE INSERT ON test.tbl_subject
    FOR EACH ROW BEGIN
    SET NEW.regtry_id = (
        SELECT IF(
            NEW.regtry_id = 1,
            IFNULL(MAX(regtry_id), 0) + 1,
            0
        )
        FROM test.tbl_subject
    );
    END; $$
DELIMITER ;