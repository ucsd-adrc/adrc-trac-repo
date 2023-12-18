create table adrc.tbl_longitudinal
(
    id                                                  serial
        primary key,
    create_date                                         timestamp with time zone    default CURRENT_TIMESTAMP,
    create_by                                           varchar(255)                default ''::character varying,
    anniversary_mo                                      varchar(255),
    anniversary_day                                     varchar(255),
    anniversary_yr                                      varchar(255),
    next_appointment_mo                                 varchar(255),
    next_appointment_yr                                 varchar(255),
    visit_notes                                         text,
    ftd_forms                                           varchar(255),
    dlb_forms                                           varchar(255),
    informant                                           integer,
    dual_language_testing_required                      boolean,
    demographic_procedure_agree_consent_autopsy_signed  varchar(255)
        references adrc.combo_yes_no_maybe,
    demographic_procedure_agree_consent_imaging_signed  varchar(255)
        references adrc.combo_yes_no_maybe,
    demographic_procedure_agree_lumbar_puncture_signed  varchar(255)
        references adrc.combo_yes_no_maybe,
    demographic_consent_version                         varchar(255)
        references adrc.combo_subject_consent_version,
    demographic_consent_version_date                    date,
    wants_diagnosis                                     varchar(255)
        references adrc.combo_yes_no_maybe,
    wants_neuropsych                                    varchar(255)
        references adrc.combo_yes_no_maybe,
    feedback_to                                         varchar(255),
    feedback_by_email                                   varchar(255)
        references adrc.combo_yes_no_maybe,
    release_records_signed                              varchar(255)
        references adrc.combo_yes_no_maybe,
    release_records_physician                           datetime
        references adrc.tbl_staff,
    subject_status_adrc_xfer                            boolean,
    subject_status_adrc_xfer_name                       varchar(255)
);

alter table adrc.tbl_longitudinal
    owner to "adrc-admin";