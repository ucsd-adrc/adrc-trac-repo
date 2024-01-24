insert into adrc.tbl_visits
(
    id,
    create_date,
    create_by,
    subject_id
)
select
    visit_rec_id                                as id,
    COALESCE(create_date, CURRENT_DATE)         as create_date,
    COALESCE(create_by, '')                     as create_by,
    subject_rec_id                              as subject_id
from transfer.tbl_visits;

SELECT setval('adrc.tbl_visits_id_seq', (SELECT MAX(id) FROM adrc.tbl_visits));