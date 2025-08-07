DROP TABLE adrc.tbl_redcap_screening_records;

DROP TRIGGER sync_last_modified ON adrc.tbl_redcap_registry_records;

DROP TRIGGER sync_last_modified ON adrc.tbl_redcap_screening_records;

CREATE TRIGGER tgr_sync_last_modified
BEFORE UPDATE ON adrc.tbl_redcap_registry_records
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_sync_last_modified();
