INSERT INTO adrc.tbl_subject_screen
(
    subject_id
)
SELECT subject_rec_id
FROM transfer.tbl_subject_screen
ORDER BY subject_screen_rec_id;
