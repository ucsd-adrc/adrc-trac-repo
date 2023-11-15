-- 01_tbl_subject tables
CREATE DATABASE IF NOT EXISTS test;
GRANT ALL ON `test`.* TO 'adrc-user'@'%';

DROP TABLE      IF EXISTS test.combo_referred_status;
CREATE TABLE    test.combo_referred_status   LIKE adrc.combo_referred_status;
INSERT INTO     test.combo_referred_status   SELECT * FROM adrc.combo_referred_status;

DROP TABLE      IF EXISTS test.combo_referral_src;
CREATE TABLE    test.combo_referral_src   LIKE adrc.combo_referral_src;
INSERT INTO     test.combo_referral_src   SELECT * FROM adrc.combo_referral_src;

DROP TABLE      IF EXISTS test.combo_facilitating_program;
CREATE TABLE    test.combo_facilitating_program   LIKE adrc.combo_facilitating_program;
INSERT INTO     test.combo_facilitating_program   SELECT * FROM adrc.combo_facilitating_program;

DROP TABLE      IF EXISTS test.tbl_subject;
CREATE TABLE    test.tbl_subject                LIKE adrc.tbl_subject;
INSERT INTO     test.tbl_subject 
    (id, create_date, create_by, regtry_id, first_name, middle_name, last_name, 
    recruitment_exclude_all_protocols, recruitment_exclude_all_date, recruitment_exclude_all_reason,
    recruitment_referral_source_id, recruitment_referral_is_nonprof, recruitment_facilitating_program_id,
    recruitment_initial_contact_date, recruitment_referral_comments, recruitment_comments,
    recruitment_packet_mailed_date_1, recruitment_packet_mailed_date_2,
    recruitment_signed_auth_received, recruitment_perm_provide_enrollment_status_receive_date,
    recruitment_enrollment_status_send_date)
SELECT 
    id, create_date, create_by, regtry_id, first_name, middle_name, last_name,
    recruitment_exclude_all_protocols, recruitment_exclude_all_date, recruitment_exclude_all_reason,
    recruitment_referral_source_id, recruitment_referral_is_nonprof, recruitment_facilitating_program_id,
    recruitment_initial_contact_date, recruitment_referral_comments, recruitment_comments,
    recruitment_packet_mailed_date_1, recruitment_packet_mailed_date_2,
    recruitment_signed_auth_received, recruitment_perm_provide_enrollment_status_receive_date,
    recruitment_enrollment_status_send_date
FROM adrc.tbl_subject;


DROP TABLE      IF EXISTS test.tbl_staff;
CREATE TABLE    test.tbl_staff                  LIKE adrc.tbl_staff;
INSERT INTO     test.tbl_staff                  SELECT * FROM adrc.tbl_staff;

DROP TABLE      IF EXISTS test.tbl_recruitment_med_record;
CREATE TABLE    test.tbl_recruitment_med_record LIKE adrc.tbl_recruitment_med_record;
INSERT INTO     test.tbl_recruitment_med_record SELECT * FROM adrc.tbl_recruitment_med_record;

-- Trigger to conditionally auto_increment the regtry_id if attempted to be set
-- DELIMITER $$
-- DROP TRIGGER IF EXISTS test.adrc_id_trigger;
-- CREATE TRIGGER test.adrc_id_trigger
--     BEFORE INSERT ON test.tbl_subject
--     FOR EACH ROW BEGIN
--     SET NEW.regtry_id = (
--         SELECT IF(
--             NEW.regtry_id = 1,
--             IFNULL(MAX(regtry_id), 0) + 1,
--             0
--         )
--         FROM test.tbl_subject
--     );
--     END; $$
-- DELIMITER ;

-- 02_tbl_protocol tables
DROP TABLE      IF EXISTS test.combo_protocol_status;
CREATE TABLE    test.combo_protocol_status  LIKE adrc.combo_protocol_status;
INSERT INTO     test.combo_protocol_status  SELECT * FROM adrc.combo_protocol_status;

DROP TABLE      IF EXISTS test.combo_subject_language;
CREATE TABLE    test.combo_subject_language LIKE adrc.combo_subject_language;
INSERT INTO     test.combo_subject_language SELECT * FROM adrc.combo_subject_language;

DROP TABLE      IF EXISTS test.combo_scanner_type;
CREATE TABLE    test.combo_scanner_type     LIKE adrc.combo_scanner_type;
INSERT INTO     test.combo_scanner_type     SELECT * FROM adrc.combo_scanner_type;

DROP TABLE      IF EXISTS test.combo_funding_src;
CREATE TABLE    test.combo_funding_src      LIKE adrc.combo_funding_src;
INSERT INTO     test.combo_funding_src      SELECT * FROM adrc.combo_funding_src;


DROP TABLE      IF EXISTS test.tbl_protocol;
CREATE TABLE    test.tbl_protocol   LIKE adrc.tbl_protocol;
INSERT INTO     test.tbl_protocol   SELECT * FROM adrc.tbl_protocol;

-- 10_tbl_subject_referred.sql
DROP TABLE      IF EXISTS test.tbl_subject_referred;
CREATE TABLE    test.tbl_subject_referred   LIKE adrc.tbl_subject_referred;
INSERT INTO     test.tbl_subject_referred   SELECT * FROM adrc.tbl_subject_referred;
