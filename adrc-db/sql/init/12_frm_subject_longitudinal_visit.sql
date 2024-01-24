ALTER TABLE adrc.tbl_visits
ADD column yr_in_study                                 integer,
ADD column uds_yr                                      integer,
ADD column exam_date                                   timestamp with time zone,
ADD column visit_coordinator                           integer,
ADD column neuro_date                                  timestamp with time zone,
ADD column visit_md                                    integer,
ADD column psych_date                                  timestamp with time zone,
ADD column visit_psychometrist                         integer,
ADD column biometrics_date                             timestamp with time zone,
ADD column visit_biometrist                            integer,
ADD column ncrad_date_collected                        timestamp with time zone,
ADD column ncrad_date_sent                             timestamp with time zone,
ADD column local_lab_date_sent                         timestamp with time zone,
ADD column notes                                       text,
ADD column diagnosis_call_made                         varchar(255), --take a look later, docs want timestamp
ADD column diagnosis_call_note                         varchar(255),
ADD column diagnosis_letter_sent                       varchar(255), --take a look later, docs want timestamp
ADD column feedback_letter_sent                        varchar(255), --take a look later, docs want timestamp
ADD column apt_letter_sent                             varchar(255), --take a look later, docs want timestamp
ADD column visit_transportation_provided               boolean,
ADD column compensation_made                           varchar(255),
ADD column compensation_note                           varchar(255);