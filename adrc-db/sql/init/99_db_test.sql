create schema if not exists test;
DROP TABLE IF EXISTS test.combo_referred_status;
CREATE TABLE test.combo_referred_status AS TABLE adrc.combo_referred_status;

DROP TABLE IF EXISTS test.combo_referral_src;
CREATE TABLE test.combo_referral_src AS TABLE adrc.combo_referral_src;

DROP TABLE IF EXISTS test.combo_facilitating_program;
CREATE TABLE test.combo_facilitating_program AS TABLE adrc.combo_facilitating_program;

DROP TABLE IF EXISTS test.tbl_subject;
CREATE TABLE test.tbl_subject AS TABLE adrc.tbl_subject;

DROP TABLE IF EXISTS test.tbl_recruitment_referral;
CREATE TABLE test.tbl_recruitment_referral AS TABLE adrc.tbl_recruitment_referral;

DROP TABLE IF EXISTS test.tbl_staff;
CREATE TABLE test.tbl_staff AS TABLE adrc.tbl_staff;

DROP TABLE IF EXISTS test.tbl_recruitment_med_record;
CREATE TABLE test.tbl_recruitment_med_record AS TABLE adrc.tbl_recruitment_med_record;

DROP TABLE IF EXISTS test.combo_protocol_status;
CREATE TABLE test.combo_protocol_status AS TABLE adrc.combo_protocol_status;

DROP TABLE IF EXISTS test.combo_subject_language;
CREATE TABLE test.combo_subject_language AS TABLE adrc.combo_subject_language;

DROP TABLE IF EXISTS test.combo_scanner_type;
CREATE TABLE test.combo_scanner_type AS TABLE adrc.combo_scanner_type;

DROP TABLE IF EXISTS test.combo_funding_src;
CREATE TABLE test.combo_funding_src AS TABLE adrc.combo_funding_src;

DROP TABLE IF EXISTS test.tbl_protocol;
CREATE TABLE test.tbl_protocol AS TABLE adrc.tbl_protocol;


DROP TABLE IF EXISTS test.tbl_protocol_data_subject_type;
CREATE TABLE test.tbl_protocol_data_subject_type AS TABLE adrc.tbl_protocol_data_subject_type;


DROP TABLE IF EXISTS test.tbl_protocol_data_study_procedure;
CREATE TABLE test.tbl_protocol_data_study_procedure AS TABLE adrc.tbl_protocol_data_study_procedure;


