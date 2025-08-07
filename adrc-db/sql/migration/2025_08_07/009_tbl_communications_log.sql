ALTER TABLE adrc.tbl_communications_log
ADD CONSTRAINT tbl_communications_log_protocol_id_fk
FOREIGN KEY (protocol_id)
REFERENCES adrc.tbl_protocol
ON UPDATE CASCADE
ON DELETE CASCADE;

ALTER TABLE adrc.tbl_communications_log
DROP CONSTRAINT tbl_communications_log_subject_id_fk;

ALTER TABLE adrc.tbl_communications_log
ADD CONSTRAINT tbl_communications_log_subject_id_fk
FOREIGN KEY (subject_id)
REFERENCES adrc.tbl_subject
ON UPDATE CASCADE
ON DELETE CASCADE;
