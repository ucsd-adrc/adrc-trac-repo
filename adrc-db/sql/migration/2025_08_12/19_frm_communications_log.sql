ALTER TABLE adrc.tbl_communications_log
ALTER COLUMN contact_date_and_time TYPE timestamptz USING contact_date_and_time AT TIME ZONE 'UTC';
