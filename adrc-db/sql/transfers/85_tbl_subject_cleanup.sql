-- set demographic_last_agreement_update_date to NULL
-- reason: the trigger for this column updates it with the current date whenever
--          an insert or update occurs on fields under the agreement section. 
--          Since the reset script updates/inserts to tbl_subject after the trigger
--          is created, this update statement cleans up all values. 

UPDATE adrc.tbl_subject
SET demographic_last_agreement_update_date = NULL;
