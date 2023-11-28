create schema if not exists test;



-- 00: combo tables
DROP TABLE IF EXISTS test.combo_referred_status;
CREATE TABLE test.combo_referred_status (LIKE adrc.combo_referred_status including all);
INSERT INTO adrc.combo_referred_status
SELECT
    *
FROM test.combo_referred_status;
ALTER TABLE adrc.combo_referred_status
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.combo_referral_src;
CREATE TABLE test.combo_referral_src (LIKE adrc.combo_referral_src including all);
INSERT INTO test.combo_referral_src
SELECT
    *
FROM adrc.combo_referral_src;
ALTER TABLE test.combo_referral_src
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.combo_facilitating_program;
CREATE TABLE test.combo_facilitating_program (LIKE adrc.combo_facilitating_program including all);
INSERT INTO test.combo_facilitating_program
SELECT
    *
FROM adrc.combo_facilitating_program;
ALTER TABLE test.combo_facilitating_program
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.combo_protocol_status;
CREATE TABLE test.combo_protocol_status (LIKE adrc.combo_protocol_status including all);
INSERT INTO test.combo_protocol_status
SELECT
    *
FROM adrc.combo_protocol_status;
ALTER TABLE test.combo_protocol_status
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.combo_subject_language;
CREATE TABLE test.combo_subject_language (LIKE adrc.combo_subject_language including all);
INSERT INTO test.combo_subject_language
SELECT
    *
FROM adrc.combo_subject_language;
ALTER TABLE test.combo_subject_language
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.combo_scanner_type;
CREATE TABLE test.combo_scanner_type (LIKE adrc.combo_scanner_type including all);
INSERT INTO test.combo_scanner_type
SELECT
    *
FROM adrc.combo_scanner_type;
ALTER TABLE test.combo_scanner_type
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.combo_funding_src;
CREATE TABLE test.combo_funding_src (LIKE adrc.combo_funding_src including all);
INSERT INTO test.combo_funding_src
SELECT
    *
FROM adrc.combo_funding_src;
ALTER TABLE test.combo_funding_src
    OWNER TO "adrc_user";
-- 


-- 0X: general tables
DROP TABLE IF EXISTS test.tbl_subject;
CREATE TABLE test.tbl_subject (LIKE adrc.tbl_subject including all);
INSERT INTO test.tbl_subject (
    id,
    create_date,
    create_by,
    regtry_id,
    first_name,
    middle_name,
    last_name   
)
SELECT
    id,
    create_date,
    create_by,
    regtry_id,
    first_name,
    middle_name,
    last_name   
FROM adrc.tbl_subject;
ALTER TABLE test.tbl_subject
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.tbl_staff;
CREATE TABLE test.tbl_staff (LIKE adrc.tbl_staff including all);
INSERT INTO test.tbl_staff
SELECT
    *
FROM adrc.tbl_staff;
ALTER TABLE test.tbl_staff
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.tbl_protocol;
CREATE TABLE test.tbl_protocol (LIKE adrc.tbl_protocol including all);
INSERT INTO test.tbl_protocol
SELECT
    *
FROM adrc.tbl_protocol;
ALTER TABLE test.tbl_protocol
    OWNER TO "adrc_user";
-- 



-- 1X: subject aux tables
DROP TABLE IF EXISTS test.tbl_recruitment_med_record;
CREATE TABLE test.tbl_recruitment_med_record (LIKE adrc.tbl_recruitment_med_record including all);
INSERT INTO test.tbl_recruitment_med_record
SELECT
    *
FROM adrc.tbl_recruitment_med_record;
ALTER TABLE test.tbl_recruitment_med_record
    OWNER TO "adrc_user";

DROP TABLE IF EXISTS test.tbl_recruitment;
CREATE TABLE test.tbl_recruitment (LIKE adrc.tbl_recruitment including all);
INSERT INTO test.tbl_recruitment
SELECT
    *
FROM adrc.tbl_recruitment;
ALTER TABLE test.tbl_recruitment
    OWNER TO "adrc_user";
-- 



-- 2X: protocol aux tables
DROP TABLE IF EXISTS test.tbl_protocol_info;
CREATE TABLE test.tbl_protocol_info (LIKE adrc.tbl_protocol_info including all);
INSERT INTO test.tbl_protocol_info
SELECT
    *
FROM adrc.tbl_protocol_info;
ALTER TABLE test.tbl_protocol_info
    OWNER TO "adrc_user";
-- 