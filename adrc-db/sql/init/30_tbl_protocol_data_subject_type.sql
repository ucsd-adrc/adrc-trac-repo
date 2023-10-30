create table adrc.tbl_protocol_data_subject_type
(
    id          serial
        primary key,
    dx_normal   boolean,
    dx_mci      boolean,
    dx_ad       boolean,
    dx_dlb      boolean,
    dx_pdd      boolean,
    dx_ftd      boolean,
    dx_pdmci    boolean,
    dx_psp      boolean,
    dx_cbd      boolean,
    age_min     integer,
    age_max     integer,
    moca_min    integer,
    moca_max    integer,
    mmse_min    integer,
    mmse_max    integer,
    protocol_id integer
        references adrc.tbl_protocol
            on update cascade
);

alter table adrc.tbl_protocol_data_subject_type
    owner to "adrc-admin";


