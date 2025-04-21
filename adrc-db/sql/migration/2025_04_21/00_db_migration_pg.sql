--
-- PostgreSQL database dump
--

-- Dumped from database version 16.0 (Debian 16.0-1.pgdg120+1)
-- Dumped by pg_dump version 16.0 (Debian 16.0-1.pgdg120+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: migration; Type: SCHEMA; Schema: -; Owner: adrc-admin
--

CREATE SCHEMA migration;


ALTER SCHEMA migration OWNER TO "adrc-admin";

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: tbl_staff; Type: TABLE; Schema: migration; Owner: adrc-admin
--

CREATE TABLE migration.tbl_staff (
    staff_rec_id integer,
    create_date timestamp with time zone,
    create_by character varying(50),
    inactive_date timestamp with time zone,
    staff_type_rec_id integer,
    location_rec_id integer,
    staff_url text,
    staff_bio text,
    staff_picture bytea,
    staff_fullname character varying(50),
    staff_lname character varying(255),
    staff_fname character varying(255),
    staff_mname character varying(255),
    staff_credential character varying(255),
    staff_organization character varying(60),
    staff_department character varying(100),
    staff_medical_group character varying(50),
    staff_ucsd_mail_code character varying(50),
    staff_email_primary character varying(255),
    staff_email_alternate character varying(50),
    staff_tel_primary character varying(50),
    staff_tel_primary_ext character varying(50),
    staff_tel_primary_note character varying(50),
    staff_tel_alt1 character varying(50),
    staff_tel_alt1_ext character varying(50),
    staff_tel_alt1_note character varying(50),
    staff_tel_alt2 character varying(50),
    staff_tel_alt2_ext character varying(50),
    staff_tel_alt2_note character varying(50),
    staff_tel_fax_primary character varying(50),
    staff_tel_fax_primary_note character varying(50),
    staff_tel_fax_alt1 character varying(50),
    staff_tel_fax_alt1_note character varying(50),
    staff_tel_mobile character varying(50),
    staff_tel_mobile_note character varying(50),
    staff_tel_pager character varying(50),
    staff_tel_pager_note character varying(50),
    staff_address1_company character varying(50),
    staff_address1_street1 character varying(255),
    staff_address1_street2 character varying(255),
    staff_address1_city character varying(255),
    ciity_state_zip character varying(50),
    staff_address1_state character varying(50),
    staff_address1_zip character varying(50),
    staff_cv bytea,
    staff_cv_update_date timestamp with time zone,
    staff_biosketch bytea,
    staff_biosketch_date timestamp with time zone,
    staff_cert_required boolean,
    "staff_cert_Human_Subjects_ID" character varying(50),
    staff_cert_human_subjects_exp_date timestamp with time zone,
    "staff_cert_HIPAA_Subjects_ID" character varying(50),
    "staff_cert_HIPAA_subjects_exp_date" timestamp with time zone,
    staff_outreach_md boolean,
    outreach_verified character varying(255),
    outreach_new_priority_categories double precision,
    "outreach_MD_OTHER" double precision,
    outreach_speciality character varying(255),
    outreach_dissemination_status character varying(255),
    outreach_specific_materials_provided character varying(255),
    outreach_date_provided character varying(255),
    outreach_method_dissemination character varying(255),
    outreach_adrc_contact_person character varying(255),
    outreach_who_made_initial_contact_when character varying(255),
    "outreach_date_ most_ recent_ contact" character varying(255),
    outreach_how_heard_about_us character varying(255),
    outreach_see_dementia_patients character varying(255),
    "outreach_see_PD_patients" character varying(50),
    outreach_adrcrelationship character varying(50),
    outreach_contact_origin character varying(50),
    outreach_tier character varying(50),
    outreach_willing_to_refer character varying(255),
    "outreach_pre-outreach_referrals" character varying(255),
    outreach_post_outreach_referrals character varying(255),
    outreach_tier_1 double precision,
    outreach_visit_made timestamp with time zone,
    outreach_method_of_dissemination_1 character varying(255),
    outreach_rec_id integer,
    staff_active_ck boolean,
    staff_ucsd_ck boolean,
    staff_physician_ck boolean,
    staff_title character varying(25),
    staff_visit_notes character varying(255),
    staff_adrc_ck boolean,
    staff_prom_ck boolean,
    modified_date timestamp with time zone
);


ALTER TABLE migration.tbl_staff OWNER TO "adrc-admin";

--
-- Data for Name: tbl_staff; Type: TABLE DATA; Schema: migration; Owner: adrc-admin
--

COPY migration.tbl_staff (staff_rec_id, create_date, create_by, inactive_date, staff_type_rec_id, location_rec_id, staff_url, staff_bio, staff_picture, staff_fullname, staff_lname, staff_fname, staff_mname, staff_credential, staff_organization, staff_department, staff_medical_group, staff_ucsd_mail_code, staff_email_primary, staff_email_alternate, staff_tel_primary, staff_tel_primary_ext, staff_tel_primary_note, staff_tel_alt1, staff_tel_alt1_ext, staff_tel_alt1_note, staff_tel_alt2, staff_tel_alt2_ext, staff_tel_alt2_note, staff_tel_fax_primary, staff_tel_fax_primary_note, staff_tel_fax_alt1, staff_tel_fax_alt1_note, staff_tel_mobile, staff_tel_mobile_note, staff_tel_pager, staff_tel_pager_note, staff_address1_company, staff_address1_street1, staff_address1_street2, staff_address1_city, ciity_state_zip, staff_address1_state, staff_address1_zip, staff_cv, staff_cv_update_date, staff_biosketch, staff_biosketch_date, staff_cert_required, "staff_cert_Human_Subjects_ID", staff_cert_human_subjects_exp_date, "staff_cert_HIPAA_Subjects_ID", "staff_cert_HIPAA_subjects_exp_date", staff_outreach_md, outreach_verified, outreach_new_priority_categories, "outreach_MD_OTHER", outreach_speciality, outreach_dissemination_status, outreach_specific_materials_provided, outreach_date_provided, outreach_method_dissemination, outreach_adrc_contact_person, outreach_who_made_initial_contact_when, "outreach_date_ most_ recent_ contact", outreach_how_heard_about_us, outreach_see_dementia_patients, "outreach_see_PD_patients", outreach_adrcrelationship, outreach_contact_origin, outreach_tier, outreach_willing_to_refer, "outreach_pre-outreach_referrals", outreach_post_outreach_referrals, outreach_tier_1, outreach_visit_made, outreach_method_of_dissemination_1, outreach_rec_id, staff_active_ck, staff_ucsd_ck, staff_physician_ck, staff_title, staff_visit_notes, staff_adrc_ck, staff_prom_ck, modified_date) FROM stdin;
2598	2023-04-06 14:17:30-07	MIGRATIONS_TESTING	\N	\N	\N	\N	\N	\N	\N	EDIT conflict	Migration	\N	\N	\N	UCSD ADRC	Psychometrist	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	t	t	f	psychometrist	\N	t	f	2025-04-21 11:19:21-07
2601	2023-08-02 10:57:38-07	MIGRATIONS_TESTING	\N	\N	\N	\N	\N	\N	\N	EDIT	Migration	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	f	f	f	\N	\N	f	f	2025-04-21 11:19:11-07
2602	2025-04-18 12:35:06-07	MIGRATIONS_TESTING	\N	\N	\N	\N	\N	\N	\N	NEW	Migration	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	f	f	f	\N	\N	f	f	2025-04-18 13:48:42-07
2603	2025-04-21 11:17:58-07	MIGRATIONS_TESTING	\N	\N	\N	\N	\N	\N	\N	NEW conflict	Migration	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	f	\N	\N	\N	\N	f	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	\N	0	f	f	f	\N	\N	f	t	2025-04-21 11:20:00-07
\.


--
-- PostgreSQL database dump complete
--

