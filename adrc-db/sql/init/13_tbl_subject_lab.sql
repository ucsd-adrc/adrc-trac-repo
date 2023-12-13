create table adrc.tbl_subject_lab
(
    id                                  serial primary key,
    subject_lab_id                      integer,
    create_date                         timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                           varchar(255)             default ''::character varying,
    lp_protocol_rec_id                  integer,
    lp_date_scheduled                   timestamp with time zone,
    lp_date_extracted                   timestamp with time zone,
    lp_ADRC_vis                         integer, 
    lp_ccs_extracted                    integer,
    lp_CSFID                            varchar(255),
    lp_analyzed                         varchar(255),
    lp_date_NCRAD_collected             timestamp with time zone,
    lp_date_local_lab_sent              timestamp with time zone, 
    lp_notes                            varchar(255),
    lp_clinician                        varchar(255),
    mri_protocol_rec_id                 integer, 
    mri_date_scanned                    timestamp with time zone,
    mri_scanner_type                    varchar(255),
    mri_scanner_locatio                 varchar(255),
    VMRI_analyzed                       integer,
    mri_notes                           varchar(255),
    pwv_notes                           varchar(255),
    pwv_protocol_rec_id                 integer,
    datepwv                             timestamp with time zone,
    pwv_ADRCvis                         varchar(255),
    pwv_notes                           varchar(255),
    pet_protocol_rec_id                 integer,
    pet_date_scanned                    timestamp with time zone,
    pet_image_type                      varchar(255),
    pet_scan_available                  varchar(255),
    pet_analyzed                        varchar(255),
    pet_notes                           varchar(255),
    pet_tracer_type                     varchar(255),

);

ALTER TABLE adrc.tbl_subject_lab
    OWNER TO "adrc-admin";


