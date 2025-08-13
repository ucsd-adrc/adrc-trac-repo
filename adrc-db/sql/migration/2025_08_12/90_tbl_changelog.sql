ALTER TABLE adrc.tbl_changelog
ALTER COLUMN "timestamp" TYPE timestamptz USING "timestamp" AT TIME ZONE 'UTC';
