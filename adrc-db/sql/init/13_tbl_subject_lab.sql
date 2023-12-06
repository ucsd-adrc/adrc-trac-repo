create table adrc.tbl_subject_lab
(
    id                                  serial primary key,
    create_date                         timestamp with time zone default CURRENT_TIMESTAMP,
    create_by                           varchar(255)             default ''::character varying,
    protocol_rec_id                     integer,
    dateScheduled                       timestamp with time zone,
    dateExtracted                       timestamp with time zone,
    ADRCvis                             integer, 
    ccsExtracted                        integer,
    CSFID                               varchar(255),
    dateBioStacCollected                timestamp with time zone,
    dateBioStacSent                     timestamp with time zone,
    dateLocalLabSent                    timestamp with time zone, 
    Notes                               varchar(255),
    mri_protocol_rec_id                 integer, 
    scanned                             varchar(255),
    dateScanned                         timestamp with time zone,
    scannerType                         varchar(255),
    scannerLocation                     varchar(255),
    inOsirix                            varchar(255),
    VMRIanalyzed                        integer,
    pwv_notes                           varchar(255),
    pwv_protocol_rec_id                 integer,
    datepwv                             timestamp with time zone,
    pwv_ADRCvis                         varchar(255),
    pwv_status                          varchar(255),
    mri_notes                           varchar(255),
    amyloid_protocol_rec_id             integer,
    amyloid_date_scanned                timestamp with time zone,
    image_type                          varchar(255),
    image_available                     varchar(255)

);

ALTER TABLE adrc.tbl_subject_lab
    OWNER TO "adrc-admin";


