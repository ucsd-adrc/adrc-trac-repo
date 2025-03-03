DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject')) THEN
        update adrc.tbl_subject as dest1
        set
            mmse = src1.mmse,
            mmse_date = src1.mmse_date,
            mmse_comment = src1.mmse_comment,
            lst_moca_yr = src1."LstMOCAYr",
            lst_moca_dat = src1."LstMOCAdat",
            lst_moca = src1."LstMOCA",
            lst_mms_yr = src1."LstMMSYr",
            lst_mms_dat = src1."LstMMSdat",
            lst_mms = src1."LstMMS",
            lst_drs_yr = src1."LstDRSYr",
            lst_drs_dat = src1."LstDRSdat",
            lst_drs = src1."LstDRS",
            lst_cdr_yr = src1."LstCDRYr",
            lst_cdr_dat = src1."LstCDRdat",
            cdrglob = src1."CDRGLOB",
            lst_cog_stat_yr = src1."LstCOGSTATYr",
            lst_cog_stat_dat = src1."LstCOGSTATdat",
            lst_cog_stat = src1."LstCOGSTAT",
            lst_cog_mem_yr = src1."LstCOGMEMYr",
            lst_cog_mem_dat = src1."LstCOGMEMdat",
            lst_cog_mem = src1."LstCOGMEM",
            lst_cog_lan_yr = src1."LstCOGLANYr",
            lst_cog_lan_dat = src1."LstCOGLANdat",
            lst_cog_lan = src1."LstCOGLAN",
            lst_cog_att_yr = src1."LstCOGATTYr",
            lst_cog_att_dat = src1."LstCOGATTdat",
            lst_cog_att = src1."LstCOGATT",
            lst_cog_ex_yr = src1."LstCOGEXYr",
            lst_cog_ex_dat = src1."LstCOGEXdat",
            lst_cog_ex = src1."LstCOGEX",
            lst_cog_vis_yr = src1."LstCOGVISYr",
            lst_cog_vis_dat = src1."LstCOGVISdat",
            lst_cog_vis = src1."LstCOGVIS",
            lst_dxn_yr = src1."LstDXNYr",
            lst_dxn_dat = src1."LstDXNdat",
            lst_dxn = src1."LstDXN",
            lst_dx_yr = src1."LstDxYr",
            lst_dx_dat = src1."LstDXDAT",
            mcimem = src1."MCIMEM",
            mcilan = src1."MCILAN",
            mciatt = src1."MCIATT",
            mciex = src1."MCIEX",
            mcivis = src1."MCIVIS"

        from migration.tbl_subject as src1
        where dest1.id = src1.subject_rec_id;

        PERFORM SETVAL('adrc.tbl_subject_id_seq', (select MAX(id) from adrc.tbl_subject));

    ELSE
        RAISE NOTICE 'tbl_subject in 18_tbl_subject_cognitive_migration.sql missing, skipped';
    END IF;
END
$$;

DO
$$
BEGIN
    IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'migration'
    AND TABLE_NAME = 'tbl_subject_screen')
    AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
    WHERE TABLE_SCHEMA = 'adrc'
    AND TABLE_NAME = 'tbl_subject_screen')) THEN
        update adrc.tbl_subject_screen as dest2
        set
            contact_memory_prob_onset_yr = src2.contact_memory_prob_onset_yr,
            contact_dx = src2.contact_dx,
            contact_diagnosis_date = src2.contact_diagnosis_date,
            contact_dx_source = src2.contact_dx_source,
            ms_brainscan = src2.ms_brainscan,
            ms_brainscan_type = src2.ms_brainscan_type,
            ms_brainscan_date = src2.ms_brainscan_date,
            cont_memprob_desc = src2."cont_MemProb_desc",
            moca = src2."MoCA",
            moca_date = src2."MoCAdate",
            moca_comment = src2.moca_comment,
            drs = src2.drs,
            drs_date = src2."drs_Date",
            drs_comment = src2.drs_comment,
            ms_day_date = src2.ms_day_date,
            ms_day_category = src2.ms_day_category,
            ms_day_wms_r_immediate_recall_a = src2."ms_day_wms_r_immediate_recall_A",
            ms_day_wms_r_delayed_recall_a = src2."ms_day_wms_r_delayed_recall_A",
            moca_visual = src2."Moca_visual",
            moca_naming = src2."Moca_naming",
            moca_digit = src2."Moca_digit",
            moca_vigilance = src2."Moca_vigilance",
            moca_subtract = src2."Moca_subtract",
            moca_repetition = src2."Moca_repetition",
            moca_fluency = src2."Moca_fluency",
            moca_abstract = src2."Moca_abstract",
            moca_recall = src2."Moca_recall",
            moca_recall_cue_cat = src2."Moca_recall_cue_cat",
            moca_recall_cue_choice = src2."Moca_recall_cue_choice",
            moca_orient = src2."Moca_orient",
            ms_day_self_assess_q1b = src2.ms_day_self_assess_q1b,
            ms_day_self_assess_q2b = src2.ms_day_self_assess_q2b,
            ms_day_self_assess_q3b = src2.ms_day_self_assess_q3b,
            ms_day_self_assess_q4b = src2.ms_day_self_assess_q4b,
            ms_day_self_assess_q5b = src2.ms_day_self_assess_q5b,
            ms_day_self_assess_q6b = src2.ms_day_self_assess_q6b,
            ms_day_self_assess_q7 = src2.ms_day_self_assess_q7,
            ms_day_self_assess_q8 = src2.ms_day_self_assess_q8,
            ms_day_self_assess_q9 = src2.ms_day_self_assess_q9,
            ms_day_self_assess_q10 = src2.ms_day_self_assess_q10,
            ms_day_self_assess_q11 = src2.ms_day_self_assess_q11,
            contact_memory_prob = src2.contact_memory_prob,
            cerad_trial1 = src2."CERAD_Trial1",
            cerad_trial2 = src2."CERAD_Trial2",
            cerad_trial3 = src2."CERAD_Trial3",
            cerad_delay = src2."CERAD_Delay",
            cerad_recog = src2."CERAD_Recog",
            ms_day_mmse = src2.ms_day_mmse

        from migration.tbl_subject_screen as src2
        where dest2.subject_id = src2.subject_rec_id;

        PERFORM SETVAL('adrc.tbl_subject_screen_id_seq', (select MAX(id) from adrc.tbl_subject_screen));
    ELSE
        RAISE NOTICE 'tbl_subject_screen in 18_tbl_subject_cognitive_migration.sql missing, skipped';
    END IF;
END
$$;
