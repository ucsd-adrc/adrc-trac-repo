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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: QualtricsRefresh; Type: TABLE; Schema: transfer; Owner: adrc-admin
--

CREATE TABLE transfer."QualtricsRefresh" (
    "ID" integer,
    "StartDate" timestamp with time zone,
    "EndDate" timestamp with time zone,
    "Status" character varying(255),
    "IPAddress" character varying(255),
    "Progress" double precision,
    "Duration (in seconds)" double precision,
    "Finished" boolean,
    "RecordedDate" timestamp with time zone,
    "ResponseId" character varying(255),
    "RecipientLastName" character varying(255),
    "RecipientFirstName" character varying(255),
    "RecipientEmail" character varying(255),
    "ExternalReference" double precision,
    "LocationLatitude" double precision,
    "LocationLongitude" double precision,
    "DistributionChannel" character varying(255),
    "UserLanguage" character varying(255),
    "QA1" character varying(255),
    "QA1_8_TEXT" character varying(255),
    "QA2" character varying(255),
    "QA3" character varying(255),
    "QA4" character varying(255),
    "QB1" character varying(255),
    "QB2" character varying(255),
    "QB3" character varying(255),
    "QB4" character varying(255),
    "QB5" character varying(255),
    "QB6" character varying(255),
    "QB7" character varying(255),
    "QB8A" double precision,
    "QB8B" double precision,
    "QB9" character varying(255),
    "QB10" double precision,
    "QB11" character varying(255),
    "QB12" character varying(255),
    "QB13" character varying(255),
    "QB14" character varying(255),
    "QB15" character varying(255),
    "QB16" character varying(255),
    "Field40" character varying(255),
    "QB17" character varying(255),
    "QB18" character varying(255),
    "QB19" text,
    "QB20" character varying(255),
    "QB21" character varying(255),
    "QB22" character varying(255),
    "QB23" character varying(255),
    "QB24" character varying(255),
    "QC2" character varying(255),
    "QC3_1" character varying(255),
    "QC3_2" character varying(255),
    "QC3_3" character varying(255),
    "QC3_4" character varying(255),
    "QC3_4_TEXT" character varying(255),
    "QC4" character varying(255),
    "QC5_1" character varying(255),
    "QC5_2" character varying(255),
    "QC5_3" character varying(255),
    "QC5_4" character varying(255),
    "QC5_5" character varying(255),
    "QC5_4_TEXT" character varying(255),
    "QC5_5_TEXT" character varying(255),
    "QC6" character varying(255),
    "QC7" character varying(255),
    "QC8_1" character varying(255),
    "QC8_2" character varying(255),
    "QC8_3" character varying(255),
    "QC8_4" character varying(255),
    "QC8_4_TEXT" character varying(255),
    "QC9" character varying(255),
    "QC10_1" character varying(255),
    "QC10_2" character varying(255),
    "QC10_3" character varying(255),
    "QC10_1_TEXT" character varying(255),
    "QC10_2_TEXT" character varying(255),
    "QC10_3_TEXT" character varying(255),
    "QC11" character varying(255),
    "QC12_1" character varying(255),
    "QC12_2" character varying(255),
    "QC12_3" character varying(255),
    "QC12_2_TEXT" character varying(255),
    "QC12_3_TEXT" character varying(255),
    "QC13" character varying(255),
    "QC14_1" character varying(255),
    "QC14_2" character varying(255),
    "QC14_3" character varying(255),
    "QC14_4" character varying(255),
    "QC14_4_TEXT" character varying(255)
);


ALTER TABLE transfer."QualtricsRefresh" OWNER TO "adrc-admin";

--
-- Name: ScoresAll; Type: TABLE; Schema: transfer; Owner: adrc-admin
--

CREATE TABLE transfer."ScoresAll" (
    "ID" integer,
    "REGTRYID" double precision,
    yrinstudy double precision,
    "NEURODX" character varying(255),
    "NEUROdate" character varying(255),
    "PRIMLANG" double precision,
    "HISPANIC" double precision,
    "DXdate" timestamp with time zone,
    "DX" character varying(255),
    "MCIMEM" character varying(255),
    "MCILAN" character varying(255),
    "MCIATT" character varying(255),
    "MCIEX" character varying(255),
    "MCIVIS" character varying(255),
    "MMSEdate" timestamp with time zone,
    "MMSE" double precision,
    "DRSdate" character varying(255),
    "DRS" character varying(255),
    "MOCA" character varying(255),
    "CDRdate" character varying(255),
    "CDRGLOB" character varying(255),
    "PATHID" character varying(255),
    "MOCAdate" character varying(255)
);


ALTER TABLE transfer."ScoresAll" OWNER TO "adrc-admin";

--
-- Name: ScoresLatest; Type: TABLE; Schema: transfer; Owner: adrc-admin
--

CREATE TABLE transfer."ScoresLatest" (
    "ID" integer,
    "REGTRYID" double precision,
    "NAS01DX" character varying(255),
    "VISITDATEA1SUBDEMO" timestamp with time zone,
    "ADRCVIS_NAS01DX" double precision,
    "ADRCVIS_D1CONSDX" double precision,
    "VISITDATED1CONSDX" timestamp with time zone,
    "DX1" character varying(255),
    "MCIMEM" character varying(255),
    "MCILAN" character varying(255),
    "MCIATT" character varying(255),
    "MCIEX" character varying(255),
    "MCIVIS" character varying(255),
    "ADRCVIS_MMSE" double precision,
    "VISITDATE_MMSE" timestamp with time zone,
    "MMSE" double precision,
    "COGSTAT" character varying(255),
    "XDOMATT" character varying(255),
    "XDOMEXE" character varying(255),
    "XDOMLAN" character varying(255),
    "XDOMVIS" character varying(255),
    "XDOMMEM" character varying(255),
    "ADRCVIS_DRS" double precision,
    "VISITDATE_DRS" character varying(255),
    "XPBS01DTO" double precision,
    "ADRCVIS_CDR" character varying(255),
    "VISITDATE_CDR" character varying(255),
    "CDRGLOB" character varying(255),
    "ADRCVIS_MOCA" character varying(255),
    "VISITDATE_MOCA" character varying(255),
    "MOCA" character varying(255),
    "LQMULTISIG" character varying(255),
    "LQLANG1PRF" character varying(255),
    "LQLANG2B" character varying(255),
    "LQLANG2PRF" character varying(255),
    "LQLANGDUALSPANISH" character varying(255),
    subject_demographic_language_1 character varying(255),
    subject_demographic_language_2 character varying(255),
    subject_demographic_language_1_degree character varying(255),
    subject_demographic_language_2_degree character varying(255),
    "PRIMLANG" double precision,
    "HISPANIC" character varying(255),
    "PATHID" double precision
);


ALTER TABLE transfer."ScoresLatest" OWNER TO "adrc-admin";

--
-- Name: mrilpok; Type: TABLE; Schema: transfer; Owner: adrc-admin
--

CREATE TABLE transfer.mrilpok (
    "ID" integer,
    "StartDate" timestamp with time zone,
    "EndDate" timestamp with time zone,
    "Status" character varying(255),
    "IPAddress" character varying(255),
    "Progress" double precision,
    "Duration (in seconds)" double precision,
    "Finished" boolean,
    "RecordedDate" timestamp with time zone,
    "ResponseId" character varying(255),
    "RecipientLastName" character varying(255),
    "RecipientFirstName" character varying(255),
    "RecipientEmail" character varying(255),
    "ExternalReference" character varying(255),
    "LocationLatitude" double precision,
    "LocationLongitude" double precision,
    "DistributionChannel" character varying(255),
    "UserLanguage" character varying(255),
    "REGTRYID" double precision,
    "NAME FORM" character varying(255),
    "Q57" timestamp with time zone,
    "Q58" double precision,
    "DOB" timestamp with time zone,
    "PACEMAKER" character varying(255),
    "LOC_OF_PACMKR" character varying(255),
    "METAL_HEAD" character varying(255),
    "METAL_HEAD_INFO" character varying(255),
    "METAL_EYES" character varying(255),
    "IMPED_METAL_DEV" character varying(255),
    "INFO_IMPED_METAL_DEV" character varying(255),
    "DENTAL_IMPL_METAL" character varying(255),
    "SURGY_BONE" character varying(255),
    "WEIGH_GT_300" character varying(255),
    "PREGNANT" character varying(255),
    "CLAUSTROPHOBIA" character varying(255),
    "MED_PROB_FLAT_ON_BCK" character varying(255),
    "EXPLAIN_MED_PROB_BCK" character varying(255),
    "IUD" character varying(255),
    "VESSELS_DEVICES" character varying(255),
    "INFO_VESSELS_DEVICES" character varying(255),
    "METAL_ON_BODY" character varying(255),
    "INFO_METAL_BODY" character varying(255),
    "PIERCING" character varying(255),
    "INFO_PIERCING" character varying(255),
    "CSF_SHUNT" character varying(255),
    "TATTOO" character varying(255),
    "YR_TATTOO" double precision,
    "PREV_SURGERY" character varying(255),
    "EXPL_PREV_SURGERY_1" double precision,
    "EXPL_PREV_SURGERY_2" character varying(255),
    "EXPL_PREV_SURGERY_3" character varying(255),
    "EXPL_PREV_SURGERY_4" character varying(255),
    "COND_PREV_MRI" character varying(255),
    "EXPL_COND_PREV_MRI" character varying(255),
    "ASTHMA_ALLERGY" character varying(255),
    "MED_ALLERGY" character varying(255),
    "TRANS_MED_PATCH" character varying(255),
    "TYPE_TRANS_MED_PATCH" character varying(255),
    "HEARING_AID_OR_DENT" character varying(255),
    "RCNT_HEAD_INJURY" character varying(255),
    "MEDS_INFR_BLOOD_CLOT" character varying(255),
    "HIST_DIS_INFR_CLOT" character varying(255),
    "NEURO_PROBLEMS" character varying(255),
    "ALLERGY_LATEX" character varying(255),
    "Q62" character varying(255),
    "Q62_1_TEXT" character varying(255),
    "Q63" character varying(255),
    "Q63_1_TEXT" character varying(255),
    "SIG FORM_Id" character varying(255),
    "SIG FORM_Name" character varying(255),
    "SIG FORM_Size" double precision,
    "SIG FORM_Type" character varying(255)
);


ALTER TABLE transfer.mrilpok OWNER TO "adrc-admin";

--
-- Name: TABLE "QualtricsRefresh"; Type: ACL; Schema: transfer; Owner: adrc-admin
--

GRANT ALL ON TABLE transfer."QualtricsRefresh" TO adrc_user;


--
-- Name: TABLE "ScoresAll"; Type: ACL; Schema: transfer; Owner: adrc-admin
--

GRANT ALL ON TABLE transfer."ScoresAll" TO adrc_user;


--
-- Name: TABLE "ScoresLatest"; Type: ACL; Schema: transfer; Owner: adrc-admin
--

GRANT ALL ON TABLE transfer."ScoresLatest" TO adrc_user;


--
-- Name: TABLE mrilpok; Type: ACL; Schema: transfer; Owner: adrc-admin
--

GRANT ALL ON TABLE transfer.mrilpok TO adrc_user;


--
-- PostgreSQL database dump complete
--

