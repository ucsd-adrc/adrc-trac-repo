create table adrc.tbl_protocol
(
    id                             serial primary key,
    create_date                    timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                      varchar(255)             default ''::character varying,
    status_id                      integer
        references adrc.combo_protocol_status
            on update cascade,
    start_date                     date,
    end_date                       date,
    title                          varchar(255),
    abbreviation                   varchar(255),
    description                    text,
    primary_investigator_id        integer
        references adrc.tbl_staff
            on update cascade,
    secondary_investigator_id      integer
        references adrc.tbl_staff
            on update cascade,
    funding_src_id                 integer
        references adrc.combo_funding_src
            on update cascade,
    funding_start_date             date,
    funding_end_date               date,
    grant_key                      varchar(255),
    ucsd_irb_key                   varchar(255),
    ucsd_irb_initial_approval_date date,
    ucsd_irb_current_approval_date date,
    ucsd_irb_expire_date           date,
    enrollment_start_date          date,
    enrollment_end_date            date,
    assigned_subjects_count        integer,
    adrc_enroll_is_necessary       boolean,
    subject_lang_english           boolean,
    subject_lang_spanish           boolean,
    subject_lang_bilingual         boolean
);

alter table adrc.tbl_protocol
    owner to "adrc-admin";

create unique index title
    on adrc.tbl_protocol (title);


