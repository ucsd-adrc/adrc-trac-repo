create table adrc.tbl_subject_contacts
(
    id                                  serial
        primary key,
    create_date  timestamp with time zone default CURRENT_TIMESTAMP,
    create_by    varchar(255)             default ''::character varying,
    contact_type                        varchar(255)
    relationship_with_subject           varchar(255)
    relationship_duration               varchar(255)
    live_alone                          boolean default 0
    live_with_subject                   boolean
    mailing_address                     integer
    contact_for_scheduling              integer
    autopsy_contact                     boolean default 0
    first_name                          varchar(255)
    middle_name                         varchar(255)
    last_name                           varchar(255)
    facility_type                       varchar(255)
    salutation                          varchar(255)
    salutation_2                        varchar(255)
    include_in_email_blasts             varchar(255) default 'No'
    organization_company                varchar(255)
    address_street1                     varchar(255)
    address_street2                     varchar(255)
    address_city                        varchar(255)
    address_state                       varchar(255)
    address_zip                         varchar(255)
    email_primary                       varchar(255)
    email_secondary                     varchar(255)
    tel_home                            varchar(255)
    tel_work                            varchar(255)
    tel_mobile                          varchar(255)
    tel_other                           varchar(255)
    preferred_phone                     varchar(255)
    comment                             varchar(255)
);

alter table adrc.tbl_subject_contacts
    owner to "adrc-admin";