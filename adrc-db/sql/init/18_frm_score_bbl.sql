alter table adrc.tbl_visits
-- add column subject_id                           integer,
-- add column yr_in_study                          integer,
add column mmse_date                            date,
add column mmse                                 integer,
add column moca_date                            date,
add column moca                                 integer,
add column drs_date                             date,
add column drs                                  integer,
add column dx_date                              date,
add column dx                                   varchar(255),
add column cdr_date                             date,
add column cdr_glob                             integer,
-- add column neuro_date                           date,
add column neuro_dx                             varchar(255),
add column visit_date                           varchar(255),
add column lm_date                              date,
add column lm_immediate_recall                  varchar(255), --temp
add column lm_delayed_recall                    varchar(255), --temp
add column cs_date                              date, 
add column cs_immediate_recall                  varchar(255), --temp
add column cs_delayed_recall                    varchar(255), --temp
add column source_protocol                      integer,
add column cog_comment                          varchar(255),
add column moca_mis                             integer,
add column t_moca                               integer,
add column neuro_dx_other                       varchar(255),
add column contact_memory_prob                  varchar(255),
add column contact_memory_prob_onset_yr         date;

CREATE OR REPLACE FUNCTION adrc.fn_tgr_dx()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$ 
BEGIN
    IF (NEW.dx = 'FTD') THEN
      UPDATE adrc.tbl_subject
      SET ftd_forms = 'Yes'
      WHERE id = NEW.subject_id;
    ELSEIF (NEW.dx = 'DLB') THEN
      UPDATE adrc.tbl_subject
      SET dlb_forms = 'Yes'
      WHERE id = NEW.subject_id;
    ELSEIF (NEW.dx = 'DS') THEN
      UPDATE adrc.tbl_subject
      SET downs_module_needed = 'Yes'
      WHERE id = NEW.subject_id;
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER tgr_dx
BEFORE INSERT OR UPDATE OF dx ON adrc.tbl_visits
FOR EACH ROW
EXECUTE FUNCTION adrc.fn_tgr_dx();