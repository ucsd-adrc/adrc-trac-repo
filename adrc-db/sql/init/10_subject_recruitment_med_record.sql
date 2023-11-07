create table adrc.tbl_recruitment_med_record
(
    id                                          serial
        primary key,
    create_date                                 timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                                   varchar(255)             default ''::character varying,
    subject_id                                  integer
        constraint tbl_recruitment_med_record_subject_id
            references adrc.tbl_subject
            on update cascade on delete cascade,
    staff_id                                    integer
        references adrc.tbl_staff
            on update cascade on delete cascade,
    request_date                                timestamp with time zone,
    response_date                               timestamp with time zone,
    request_note                                text,
    request_sent                                boolean,
);

alter table adrc.tbl_recruitment_med_record
    owner to "adrc-admin";

