ALTER TABLE adrc.tbl_contacts
ADD COLUMN username           VARCHAR(255),
ADD COLUMN date               DATE,
ADD COLUMN reason             TEXT,
ADD COLUMN result             VARCHAR(255);