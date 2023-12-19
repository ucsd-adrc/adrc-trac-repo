create table adrc.tbl_subject_visit
(
    id                                          serial
        primary key,
    create_date                                 timestamp with time zone    default CURRENT_TIMESTAMP,
    create_by                                   varchar(255)                default ''::character varying,
    yr_in_study                                 integer,
    uds_yr                                      integer,
    exam_date                                   timestamp with time zone,
    visit_coordinator                           integer,
    neuro_date                                  timestamp with time zone,
    visit_md                                    integer,
    psych_date                                  timestamp with time zone,
    visit_psychometrist                         integer,
    biometrics_date                             timestamp with time zone,
    visit_biometrist                            integer,
    ncrad_date_collected                        timestamp with time zone,
    ncrad_date_sent                             timestamp with time zone,
    local_lab_date_sent                         timestamp with time zone,
    notes                                       text,
    diagnosis_call_made                         timestamp with time zone,
    diagnosis_call_note                         varchar(255),
    diagnosis_letter_sent                       timestamp with time zone,
    feedback_letter_sent                        timestamp with time zone,
    apt_letter_sent                             timestamp with time zone,
    visit_transportation_provided               boolean,
    compensation_made                           varchar(255),
    compensation_note                           varchar(255)
);

alter table adrc.tbl_subject_visit
    owner to "adrc-admin";