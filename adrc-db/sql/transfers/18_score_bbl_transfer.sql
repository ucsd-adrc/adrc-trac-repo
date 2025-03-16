create or replace function adrc.try_date_cast(a varchar)
returns date 
LANGUAGE plpgsql 
as $$
begin
    begin
        return a::date;
    exception when others then
        return NULL;
    end;
end;
$$;

update adrc.tbl_visits as dest
set
    yr_in_study = src.yrinstudy,
    mmse_date = src."MMSEDate",
    mmse = src."MMSE",
    moca_date = src."MOCADate",
    moca = src."MOCA",
    drs_date = src."DRSdate",
    drs = src."DRS",
    dx_date = src."DXdate",
    dx = src."DX",
    cdr_date = src."CDRDate",
    cdr_glob = src."CDRGLOB",
    neuro_date =
    case
        when (src."NEUROdate" is not NULL and src."NEUROdate" != neuro_date) then src."NEUROdate"
        else neuro_date
    end,
    neuro_dx = src."NEURODX"
from transfer.tbl_visits as src
where dest.id = src.visit_rec_id;

update adrc.tbl_visits as dest2
set
    visit_date = adrc.try_date_cast(src2.contact_diagnosis_date::varchar)    
from transfer.tbl_subject_screen as src2
where dest2.subject_id = src2.subject_rec_id;

select SETVAL('adrc.tbl_visits_id_seq', (select MAX(id) from adrc.tbl_visits));
