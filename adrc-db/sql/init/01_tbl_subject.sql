create table adrc.tbl_subject
(
    id          serial 
        primary key,
    create_date timestamp with time zone default CURRENT_TIMESTAMP,
    create_by   varchar(255)             default ''::character varying,
    regtry_id   integer,
    first_name  varchar(255)                                                                  not null,
    middle_name varchar(255)             default ''::character varying,
    last_name   varchar(255)                                                                  not null,
    initials    varchar(3) generated always as ((
            (COALESCE("left"((first_name)::text, 1), ''::text) || COALESCE("left"((middle_name)::text, 1), ''::text)) ||
            COALESCE("left"((last_name)::text, 1), ''::text))) stored,
    constraint tbl_subject_name
        unique (first_name, last_name)
);

alter table adrc.tbl_subject
    owner to "adrc-admin";


