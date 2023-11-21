
create table adrc.tbl_subject_referred (
    id serial primary key,
    create_date timestamp with time zone default CURRENT_TIMESTAMP,
    create_by   varchar(255)             default ''::character varying,
    subject_id  integer 
        constraint tbl_subject_referred_id_subject_id 
        references adrc.tbl_subject
        on update cascade on delete cascade,
    protocol_id integer 
        constraint tbl_subject_referred_id_protocol_id 
        references adrc.tbl_protocol
        on update cascade on delete cascade,
    protocol_key varchar(255),
    subject_referred_status_id integer,
    subject_referred_status_date date,
    subject_referred_status_reason  varchar(255),
    subject_referred_status_comment varchar(255)
);

alter table adrc.tbl_subject_referred
    owner to "adrc-admin";
