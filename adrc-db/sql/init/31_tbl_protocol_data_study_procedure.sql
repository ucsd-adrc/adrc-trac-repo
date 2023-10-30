create table adrc.tbl_protocol_data_study_procedure
(
    id                         serial
        primary key,
    scanner_type_id            integer
        references adrc.combo_scanner_type
            on update cascade,
    scanner_location           varchar(255),
    require_blood_work         boolean,
    require_mri                boolean,
    require_neuropsych_testing boolean,
    require_lumbar_puncture    boolean,
    require_pet_tau            boolean,
    require_pet_amyloid        boolean,
    require_skin_biopsy        boolean,
    require_brain_autopsy      boolean,
    require_other              boolean,
    require_other_note         varchar(255),
    protocol_id                integer
        references adrc.tbl_protocol
            on update cascade
);

alter table adrc.tbl_protocol_data_study_procedure
    owner to "adrc-admin";


