create schema if not exists test;



-- 00: combo tables
DROP TABLE IF EXISTS test.combo_referred_status;
CREATE TABLE test.combo_referred_status AS TABLE adrc.combo_referred_status;

DROP TABLE IF EXISTS test.combo_referral_src;
CREATE TABLE test.combo_referral_src AS TABLE adrc.combo_referral_src;

DROP TABLE IF EXISTS test.combo_facilitating_program;
CREATE TABLE test.combo_facilitating_program AS TABLE adrc.combo_facilitating_program;

DROP TABLE IF EXISTS test.combo_protocol_status;
CREATE TABLE test.combo_protocol_status AS TABLE adrc.combo_protocol_status;

DROP TABLE IF EXISTS test.combo_subject_language;
CREATE TABLE test.combo_subject_language AS TABLE adrc.combo_subject_language;

DROP TABLE IF EXISTS test.combo_scanner_type;
CREATE TABLE test.combo_scanner_type AS TABLE adrc.combo_scanner_type;

DROP TABLE IF EXISTS test.combo_funding_src;
CREATE TABLE test.combo_funding_src AS TABLE adrc.combo_funding_src;
-- 


-- 0X: general tables
DROP TABLE IF EXISTS test.tbl_subject;
CREATE TABLE test.tbl_subject AS TABLE adrc.tbl_subject;

DROP TABLE IF EXISTS test.tbl_staff;
CREATE TABLE test.tbl_staff AS TABLE adrc.tbl_staff;

DROP TABLE IF EXISTS test.tbl_protocol;
CREATE TABLE test.tbl_protocol AS TABLE adrc.tbl_protocol;
-- 



-- 1X: subject aux tables
DROP TABLE IF EXISTS test.tbl_recruitment_med_record;
CREATE TABLE test.tbl_recruitment_med_record AS TABLE adrc.tbl_recruitment_med_record;

DROP TABLE IF EXISTS test.tbl_recruitment;
CREATE TABLE test.tbl_recruitment AS TABLE adrc.tbl_recruitment;
-- 



-- 2X: protocol aux tables
DROP TABLE IF EXISTS test.tbl_protocol_info;
CREATE TABLE test.tbl_protocol_info AS TABLE adrc.tbl_protocol_info;
-- 