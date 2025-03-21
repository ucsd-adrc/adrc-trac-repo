alter table adrc.tbl_visits
-- add column subject_id                           integer,
-- add column yr_in_study                          integer,
add column mmse_date date,
add column mmse integer,
add column moca_date date,
add column moca integer,
add column drs_date date,
add column drs integer,
add column dx_date date,
add column dx varchar(255),
add column cdr_date date,
add column cdr_glob double precision,
-- add column neuro_date                           date,
add column neuro_dx varchar(255),
add column visit_date varchar(255),
add column lm_date date,
add column lm_immediate_recall varchar(255), --temp
add column lm_delayed_recall varchar(255), --temp
add column cs_date date,
add column cs_immediate_recall varchar(255), --temp
add column cs_delayed_recall varchar(255), --temp
add column source_protocol varchar(255),
add column cog_comment varchar(255),
add column moca_mis integer,
add column t_moca integer,
add column neuro_dx_other varchar(255),
add column contact_memory_prob varchar(255),
add column contact_memory_prob_onset_yr date;

create or replace function adrc.fn_tgr_dx()
returns trigger
language plpgsql
as $$ 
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

create trigger tgr_dx
before insert or update of dx on adrc.tbl_visits
for each row
execute function adrc.fn_tgr_dx();

--create or replace function adrc.fn_set_default_comment()
--returns trigger
--language plpgsql
--as $$
--BEGIN
--    IF (NEW.yr_in_study IS NOT NULL AND NEW.source_protocol IS NULL) THEN
--        NEW.cog_comment = 'Longitudinal Import';
--    END IF;
--    RETURN NEW;
--END;
--$$;

--create trigger tgr_set_default_comment
--before insert on adrc.tbl_visits
--for each row
--execute function adrc.fn_set_default_comment();
