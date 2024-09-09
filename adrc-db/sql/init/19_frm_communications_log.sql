ALTER TABLE adrc.tbl_communications_log
ADD COLUMN contact_date           DATE,
ADD COLUMN contacted_by           VARCHAR(255),
ADD COLUMN method_of_contact      VARCHAR(255),
ADD COLUMN contact_type           VARCHAR(255),
ADD COLUMN spoke_to               VARCHAR(255),
ADD COLUMN regarding              VARCHAR(255),
ADD COLUMN outcome                VARCHAR(255),
ADD COLUMN comments               VARCHAR(255),
ADD COLUMN protocol_status        VARCHAR(255);