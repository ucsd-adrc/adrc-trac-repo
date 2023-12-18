create table adrc.tbl_subject_visit
(
    id                                          serial
        primary key,
    create_date                                 timestamp with time zone    default CURRENT_TIMESTAMP,
    create_by                                   varchar(255)                default ''::character varying,
    yr_in_study                                 integer,
    uds_yr                                      integer,
    exam_date                                   datetime,
    visit_coordinator                           integer,
    neuro_date                                  datetime,
    visit_md                                    integer,
    psych_date                                  datetime,
    visit_psychometrist                         integer,
    biometrics_date                             datetime,
    visit_biometrist                            integer,
    ncrad_date_collected                        datetime,
    ncrad_date_sent                             datetime,
    local_lab_date_sent                         datetime,
    notes                                       text,
    diagnosis_call_made                         datetime
        references adrc.combo_yes_no_na,
    diagnosis_call_note                         varchar(255),
    diagnosis_letter_sent                       datetime
        references adrc.combo_yes_no_na,
    feedback_letter_sent                        datetime(255)
        references adrc.combo_feedback_letter_sent,
    apt_letter_sent                             datetime
        references adrc.combo_yes_no_maybe,
    visit_transportation_provided               boolean,
    compensation_made                           varchar(255),
    compensation_note                           varchar(255),
);

alter table adrc.tbl_subject_visit
    owner to "adrc-admin";