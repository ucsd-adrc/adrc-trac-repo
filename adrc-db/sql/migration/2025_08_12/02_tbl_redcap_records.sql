ALTER TABLE adrc.tbl_redcap_registry_records
ALTER COLUMN last_modified TYPE timestamptz USING last_modified AT TIME ZONE 'UTC';
