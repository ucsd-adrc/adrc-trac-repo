create table adrc.tbl_staff
(
    id           serial
        primary key,
    create_date  timestamp with time zone default CURRENT_TIMESTAMP,
    create_by    varchar(255)             default ''::character varying,
    first_name   varchar(255) not null,
    middle_name  varchar(255)             default ''::character varying,
    last_name    varchar(255) not null,
    organization varchar(255),
    department   varchar(255),
    tel_primary  varchar(10),
    fax_primary  varchar(10)
);

alter table adrc.tbl_staff
    owner to "adrc-admin";


