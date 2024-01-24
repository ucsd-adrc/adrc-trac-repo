insert into adrc.tbl_subject_contacts
(
    id, 
    subject_id
)
select
    newcontactinfo_rec_id                   as id,
    subject_rec_id                          as subject_id
from transfer.tbl_subject_contacts;

SELECT setval('adrc.tbl_subject_contacts_id_seq', (SELECT MAX(id) FROM adrc.tbl_subject_contacts));