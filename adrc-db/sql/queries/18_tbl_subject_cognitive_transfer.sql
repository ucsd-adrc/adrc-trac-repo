INSERT INTO adrc.tbl_subject_cognitive (
    id, 
    create_date,
    create_by, 
    contact_memory_prob_onset_yr, 
    contact_dx,
    contact_dx_source, 
    ms_brainscan,
    ms_brainscan_date,
    ms_brainscan_type,
    cont_MemProb_desc,
    mmse,
    mmse_date,
    mmse_comment,
    MoCA,
    MoCAdate,
    moca_comment, 
    drs,
    drs_date,
    ms_day_date,
    ms_day_category, 
    ms_day_wms_r_immediate_recall_A,
    ms_day_wms_r_delayed_recall_A,
    MoCA_visual,
    MoCA_naming,
    MoCA_digit,
    MoCA_vigilance,
    MoCA_repetition,
    MoCA_fluency,
    MoCA_recall,
    MoCA_recall_cue_cat,
    MoCA_recall_cue_choice,
    MoCA_orient,
    ms_day_self_assess_q1b, 
    ms_day_self_assess_q2b,
    ms_day_self_assess_q3b,
    ms_day_self_assess_q4b,
    ms_day_self_assess_q5b,
    ms_day_self_assess_q6b,
    ms_day_self_assess_q7,
    ms_day_self_assess_q8,
    ms_day_self_assess_q9,
    ms_day_self_assess_q10,
    contact_memory_prob,
    CERAD_Trial1,
    CERAD_Trial2,
    CERAD_Trial3, 
    CERAD_Delay,
    CERAD_Recog,
    ms_day_mmse
)

SELECT 

    -- subject screen memory dx subform fields
    B.subject_scren_rec_id                        AS id,
    B.COALESCE(create_date, CURRENT_TIMESTAMP)    AS create_date,
    B.COALESCE(create_by, '')                     AS create_by,
    B.contact_memory_prob_onset_yr                AS contact_memory_prob_onset_yr,
    B.contact_dx                                  AS contact_dx,
    B.contact_dx_source                           AS contact_dx_source, 
    B.ms_brainscan                                AS ms_brainscan,
    B.ms_brainscan_date                           AS ms_brainscan_date,
    B.ms_brainscan_type                           AS ms_brainscan_type,
    B.cont_MemProb_desc                           AS cont_MemProb_desc,
    mmse                                          AS mmse,   
    mmse_date                                     AS mmse_date,
    mmse_comment                                  AS mmse_comment,
    B.MoCA                                        AS MoCA,
    B.MoCAdate                                    AS MoCAdate,
    B.moca_comment                                AS mmse_comment, 
    B.drs                                         AS drs,  
    B.drs_date                                    AS drs_date,
    B.ms_day_date                                 AS ms_day_date,
    B.ms_day_category                             AS ms_day_category, 
    B.ms_day_wms_r_immediate_recall_A             AS ms_day_wms_r_immediate_recall_A,
    B.ms_day_wms_r_delayed_recall_A               AS ms_day_wms_r_delayed_recall_A,
    B.MoCA_visual                                 AS MoCA_visual,
    B.MoCA_naming                                 AS MoCA_naming,
    B.MoCA_digit                                  AS MoCA_digit,
    B.MoCA_vigilance                              AS MoCA_vigilance,
    B.MoCA_repetition                             AS MoCA_repetition,
    B.MoCA_fluency                                AS MoCA_fluency,
    B.MoCA_recall                                 AS MoCA_recall,
    B.MoCA_recall_cue_cat                         AS MoCA_recall_cue_cat,
    B.MoCA_recall_cue_choice                      AS MoCA_recall_cue_choice,
    B.MoCA_orient                                 AS MoCA_orient,
    B.ms_day_self_assess_q1b                      AS ms_day_self_assess_q1b, 
    B.ms_day_self_assess_q2b                      AS ms_day_self_assess_q2b,
    B.ms_day_self_assess_q3b                      AS ms_day_self_assess_q3b,
    B.ms_day_self_assess_q4b                      AS ms_day_self_assess_q4b,
    B.ms_day_self_assess_q5b                      AS ms_day_self_assess_q5b,
    B.ms_day_self_assess_q6b                      AS ms_day_self_assess_q6b,
    B.ms_day_self_assess_q7                       AS ms_day_self_assess_q7,
    B.ms_day_self_assess_q8                       AS ms_day_self_assess_q8,
    B.ms_day_self_assess_q9                       AS ms_day_self_assess_q9,
    B.ms_day_self_assess_q10                      AS ms_day_self_assess_q10,
    B.contact_memory_prob                         AS contact_memory_prob,
    B.CERAD_Trial1                                AS CERAD_Trial1,
    B.CERAD_Trial1                                AS CERAD_Trial1,
    B.CERAD_Trial1                                AS CERAD_Trial1, 
    B.CERAD_Delay                                 AS CERAD_Delay,
    B.CERAD_Recog                                 AS ms_day_mmse,
    B.ms_day_mmse

    --BBL Form fields
    LstMOCAYR                                     AS LstMOCATr,
    LstMOCAdat                                    AS LstMOCAdat,
    LstMOCA 
    LstMMSYr
    LstMMSdat
    LSTMMS
    LstDRSYr
    LsrDRSdat
    LstDRS
    LstCDRYr
    LstCDRdat 
    CDRGLOB
    LstCOGSTATYr
    LstCOGSTATdat
    LstCOGSTAT
    LstCOGMEMYr
    LstCOGMEMdat
    LstCOGMEM
    LstCOGLANYr
    LstCOGLANdat
    LstCOGLAN
    LstCOGATTYr
    LstCOGATTdat
    LstCOGATT
    LstCOGEXYr
    LstCOGEXdat
    LstCOGEX
    LstCOGVISYr
    LstCOGVISdat
    LstCOGVIS
    LstDXNYr
    LstDXNdat
    LstDXN
    LstDxYr
    LstDXDAT
    MCIMEM
    MCILAN
    MCIATT
    MCIEX
    MCIVIS

FROM transfer.tbl_subject AS A
LEFT JOIN transfer.tbl_subject_screen AS B 
    ON transfer.tbl_subject.subject_rec_id = B.subject_rec_id
;