create table adrc.tbl_subject_visit
(
    id                                          serial
        primary key,
    create_date                                 timestamp with time zone    default CURRENT_TIMESTAMP,
    create_by                                   varchar(255)                default ''::character varying,
    entry_mo                                    varchar(255),
    entry_day                                   varchar(255),
    entry_yr                                    varchar(255),
    next_appointment_mo                         varchar(255),
    next_appointment_yr                         varchar(255),
    visit_notes                                 text,
    demographic_in_other_ucsd_study             varchar(255),
    demographic_in_other_ucsd_study_notes       varchar(255),
    ftd_forms                                   varchar(255),
    dlb_forms                                   varchar(255),
    informant                                   integer                     default 0,
    dual_language_testing_required              boolean                     default false,
    yr_in_study                                 integer,
    uds_yr                                      integer,
    exam_date                                   timestamp with time zone,
    visit_nurse                                 integer                     default 0
        references adrc.tbl_staff,
    neuro_date                                  timestamp with time zone,
    visit_md                                    integer                     default 0
        references adrc.tbl_staff,
    psych_date                                  timestamp with time zone,
    visit_psychometrist                         integer                     default 0
        references adrc.tbl_staff,
    biometrics_date                             timestamp with time zone,
    visit_biometrist                            integer                     default 0
        references adrc.tbl_staff,
    ncrad_date_collected                        timestamp with time zone,
    ndrad_date_sent                             timestamp with time zone,
    local_lab_date_sent                         timestamp with time zone,
    notes                                       text,
    diagnosis_call_made                         int
        references adrc.combo_yes_no_na,
    diagnosis_call_note                         varchar(255),
    diagnosis_letter_sent                       integer                     default 0
        references adrc.combo_yes_no_na,
    feedback_letter_sent                        varchar(255)
        references adrc.combo_feedback_letter_sent,
    apt_letter_sent                             integer
        references adrc.combo_yes_no_maybe,
    visit_transportation_provided               boolean                     default false,
    visit_voucher_status                        varchar(255),
    visit_voucher_status_comment                varchar(255)
)
