CREATE TABLE IF NOT EXISTS tbl_protocol_data_study_procedure (
    id                          INT     PRIMARY KEY AUTO_INCREMENT,
    scanner_type_id             INT,
    scanner_location            VARCHAR(255),
    require_blood_work          BIT(1),
    require_mri                 BIT(1),
    require_neuropsych_testing  BIT(1),
    require_lumbar_puncture     BIT(1),
    require_pet_tau             BIT(1),
    require_pet_amyloid         BIT(1),
    require_skin_biopsy         BIT(1),
    require_brain_autopsy       BIT(1),
    require_other               BIT(1),
    require_other_note          VARCHAR(255),
    protocol_id                INT,
    FOREIGN KEY(protocol_id) REFERENCES adrc.tbl_protocol(id),
    FOREIGN KEY (scanner_type_id)           REFERENCES  adrc.combo_scanner_type(id)
                                            ON UPDATE   CASCADE
);
