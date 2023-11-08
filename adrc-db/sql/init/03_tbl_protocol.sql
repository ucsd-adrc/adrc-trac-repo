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
    description                    text
);

alter table adrc.tbl_protocol
    owner to "adrc-admin";

create unique index title
    on adrc.tbl_protocol (title);