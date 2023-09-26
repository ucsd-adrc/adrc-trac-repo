# Overview

Refer to [frm-transfer.md][1] for details on deciding fields to extract from
AccessDB tables.

Refer to [01_tbl_subject.sql][2] for an idempotent initialization of the "adrc"
database on a local "adrc-sql" docker container hosting a MySQL server.

> Use [run-query.ps1][3] as a powershell script to run any sql files on
> adrc-sql like so:
>
> ```powershell
> # Assumes user is in directory: ADRC\adrc-db\sql\queries
> > .\run-query.ps1 .\subj_init.sql -asAdmin
> ```
>
> Refer to [connect-sql.ps1][4] comments for an explanation on docker command
> Assumptions:
>
> - user has powershell ("everybody has uno, it came with your x-box" -- sorry Mac users)
> - default values for [.env][5] file assumed

## tbl_subject

AcessDB query builder used with the `tbl_subject` and `tbl_recruitment` table
to construct the following Query:

```sql
SELECT
    tbl_subject.subject_rec_id,
	tbl_subject.create_date,
	tbl_subject.create_by,
	tbl_subject.Regtryid,
	tbl_subject.subject_fname,
	tbl_subject.subject_lname,
	tbl_subject.subject_mname,
	tbl_subject.subject_Initials,
	tbl_recruitment.ExcludeAll,
	tbl_recruitment.recruitment_excluded_all_protocols_date,
	tbl_recruitment.recruitment_excluded_all_protocols_reason,
	tbl_recruitment.recruitment_referral_source,
	tbl_recruitment.recruitment_referral_nonprof,
	tbl_recruitment.facilitatingProgram,
	tbl_recruitment.recruitment_referral_comment,
	tbl_recruitment.recruitment_comments,
	tbl_recruitment.record_packetmailed_1,
	tbl_recruitment.record_packetmailed_2,
	tbl_recruitment.record_signedauthrcvd,
	tbl_recruitment.date_permission_provide_enrollment_status_received,
	tbl_recruitment.date_enrollment_status_sent,
	tbl_recruitment.date_initial_contact
FROM        tbl_subject
LEFT JOIN   tbl_recruitment
ON          tbl_subject.subject_rec_id = tbl_recruitment.subject_rec_id;
```

Data from this query will be copy data from AccessDB to MySQL container via
the ODBC transfer method described in [table-notes.md][6]. The transferred
data will be referred to as `transfer_subject` while the initialized table
from the [subj_init.sql][2] file is referred to as `tbl_subject`.

After transfer via the ODBC transfer method, rely on the ORDINAL_POSITION
(based off order of initialization) to double check on the Column Names, Types,
and Constraints between the two tables with the following query:

```sql
SELECT
    -- ORDINAL_POSITION,
    TABLE_NAME,
    COLUMN_NAME,
    COLUMN_TYPE,
    IS_NULLABLE,
    COLUMN_KEY,
    COLUMN_DEFAULT,
    EXTRA
FROM information_schema.COLUMNS
WHERE TABLE_NAME LIKE "%subject"
ORDER BY
    ORDINAL_POSITION,
    TABLE_NAME;
```

| TABLE_NAME       | COLUMN_NAME                                             | COLUMN_TYPE  | IS_NULLABLE | COLUMN_KEY | COLUMN_DEFAULT    | EXTRA                                         |
| ---------------- | ------------------------------------------------------- | ------------ | ----------- | ---------- | ----------------- | --------------------------------------------- |
| tbl_subject      | id                                                      | int          | NO          | PRI        | NULL              | auto_increment                                |
| transfer_subject | subject_rec_id                                          | int          | YES         |            | NULL              |                                               |
| tbl_subject      | create_date                                             | datetime     | YES         |            | CURRENT_TIMESTAMP | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |
| transfer_subject | create_date                                             | datetime     | YES         |            | NULL              |                                               |
| tbl_subject      | create_by                                               | varchar(50)  | YES         |            |                   |                                               |
| transfer_subject | create_by                                               | varchar(50)  | YES         |            | NULL              |                                               |
| tbl_subject      | regtry_id                                               | int          | YES         | UNI        | NULL              |                                               |
| transfer_subject | Regtryid                                                | int          | YES         |            | NULL              |                                               |
| tbl_subject      | first_name                                              | varchar(255) | NO          | MUL        | NULL              |                                               |
| transfer_subject | subject_fname                                           | varchar(255) | YES         |            | NULL              |                                               |
| tbl_subject      | middle_name                                             | varchar(50)  | YES         |            |                   |                                               |
| transfer_subject | subject_lname                                           | varchar(255) | YES         |            | NULL              |                                               |
| tbl_subject      | last_name                                               | varchar(255) | NO          |            | NULL              |                                               |
| transfer_subject | subject_mname                                           | varchar(50)  | YES         |            | NULL              |                                               |
| tbl_subject      | initials                                                | varchar(3)   | YES         |            | NULL              | VIRTUAL GENERATED                             |
| transfer_subject | subject_Initials                                        | varchar(255) | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_exclude_all_protocols                       | bit(1)       | YES         |            | b'0'              |                                               |
| transfer_subject | ExcludeAll                                              | bit(1)       | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_exclude_all_date                            | datetime     | YES         |            | NULL              |                                               |
| transfer_subject | recruitment_excluded_all_protocols_date                 | datetime     | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_exclude_all_reason                          | text         | YES         |            | NULL              |                                               |
| transfer_subject | recruitment_excluded_all_protocols_reason               | varchar(255) | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_referral_source_id                          | int          | YES         | MUL        | NULL              |                                               |
| transfer_subject | recruitment_referral_source                             | varchar(150) | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_referral_is_nonprof                         | bit(1)       | YES         |            | b'0'              |                                               |
| transfer_subject | recruitment_referral_nonprof                            | varchar(10)  | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_facilitating_program_id                     | int          | YES         | MUL        | NULL              |                                               |
| transfer_subject | facilitatingProgram                                     | varchar(255) | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_initial_contact_date                        | datetime     | YES         |            | NULL              |                                               |
| transfer_subject | recruitment_referral_comment                            | varchar(255) | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_referral_comments                           | text         | YES         |            | NULL              |                                               |
| transfer_subject | recruitment_comments                                    | varchar(255) | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_comments                                    | text         | YES         |            | NULL              |                                               |
| transfer_subject | record_packetmailed_1                                   | datetime     | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_packet_mailed_date_1                        | datetime     | YES         |            | NULL              |                                               |
| transfer_subject | record_packetmailed_2                                   | datetime     | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_packet_mailed_date_2                        | datetime     | YES         |            | NULL              |                                               |
| transfer_subject | record_signedauthrcvd                                   | datetime     | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_signed_auth_received                        | datetime     | YES         |            | NULL              |                                               |
| transfer_subject | date_permission_provide_enrollment_status_received      | datetime     | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_perm_provide_enrollment_status_receive_date | datetime     | YES         |            | NULL              |                                               |
| transfer_subject | date_enrollment_status_sent                             | datetime     | YES         |            | NULL              |                                               |
| tbl_subject      | recruitment_enrollment_status_send_date                 | datetime     | YES         |            | NULL              |                                               |
| transfer_subject | date_initial_contact                                    | datetime     | YES         |            | NULL              |                                               |

> 42 rows in set (0.00 sec)

Explaining discrepencies between transferred data and initialized table:

| transfer (old)                            | type         | init (new)                          | type         | notes                                    |
| ----------------------------------------- | ------------ | ----------------------------------- | ------------ | ---------------------------------------- |
| subject_fname                             | varchar(255) | first_name                          | varchar(255) | new constraint req: UNIQUE(first,last)   |
| subject_rec_id                            | int          | id                                  | int          | auto-incremented. Can't manually set     |
| Regtry_id                                 | int          | regtry_id                           | int          | conditional auto-inc. Can't manually set |
| subject_Initials                          | varhar(255)  | initials                            | varchar(3)   | defaulted in orig DB. Now autogenerated  |
| recruitment_excluded_all_protocols_reason | varchar(255) | recruitment_exclude_all_reason      | text         | defaulted in orig DB. Expect large blurb |
| recruitment_referral_source               | varchar(150) | recruitment_referral_source_id      | int          | moving to combo table                    |
| recruitment_referral_nonprof              | varchar(10)  | recruitment_referral_is_nonprof     | bit(1)       | Y/N combo can be reduced to a bool field |
| facilitatingProgram                       | varchar(255) | recruitment_facilitating_program_id | int          | moving to combo table                    |
| recruitment_referral_comment              | varchar(255) | recruitment_referral_comments       | text         | defaulted in orig DB. Expect large blurb |
| recruitment_comments                      | varchar(255) | recruitment_comments                | text         | defaulted in orig DB. Expect large blurb |

Keeping these discrepencies in mind, built the following query to translate
the data from the transfer_subject table into a form that tbl_subject would
accept:

SQL file is available as [subject_recruitment_transfer.sql][7]. Can be run using
[run-query.ps1][3] for either `test` or `adrc` db. Also note the
`adrc.transfer_subject` specifies the database, while the other table names
are relative to the "current" database. This allows the query to be run to
transfer data on the db of choice (test or adrc):

```sql
INSERT INTO tbl_subject
(
    id,
    first_name,
    middle_name,
    last_name,
    create_date,
    create_by,
    regtry_id,
    -- initials,
    recruitment_exclude_all_protocols,
    recruitment_exclude_all_date,
    recruitment_exclude_all_reason,
    recruitment_referral_source_id,
    recruitment_referral_is_nonprof,
    recruitment_facilitating_program_id,
    recruitment_initial_contact_date,
    recruitment_referral_comments,
    recruitment_comments,
    recruitment_packet_mailed_date_1,
    recruitment_packet_mailed_date_2,
    recruitment_signed_auth_received,
    recruitment_perm_provide_enrollment_status_receive_date,
    recruitment_enrollment_status_send_date
)
-- SELECT * FROM (
    SELECT
        subject_rec_id,
        A.subject_fname                             AS first_name,
        COALESCE(A.subject_mname, "")               AS middle_name,
        A.subject_lname                             AS last_name,
        COALESCE(A.create_date, CURRENT_TIMESTAMP)  AS create_date,
        COALESCE(A.create_by, "")                   AS create_by,
        A.Regtryid                                  AS regtry_id,
        -- A.subject_Initials  AS initials,
        A.ExcludeAll                                AS recruitment_exclude_all_protocols,
        A.recruitment_excluded_all_protocols_date   AS recruitment_exclude_all_date,
        A.recruitment_excluded_all_protocols_reason AS recruitment_exclude_all_reason,
        B.id                                        AS recruitment_referral_source_id,
        IF(A.recruitment_referral_nonprof = 'Yes', 1,
            IF(A.recruitment_referral_nonprof = 'No', 0, Null)
        )                                           AS recruitment_referral_is_nonprof,
        C.id                                        AS recruitment_facilitating_program_id ,
        A.date_initial_contact                      AS recruitment_initial_contact_date,
        A.recruitment_referral_comment              AS recruitment_referral_comments,
        A.recruitment_comments                      AS recruitment_comments,
        A.record_packetmailed_1                                 AS recruitment_packet_mailed_date_1,
        A.record_packetmailed_2                                 AS recruitment_packet_mailed_date_2,
        A.record_signedauthrcvd                                 AS recruitment_signed_auth_received,
        A.date_permission_provide_enrollment_status_received    AS recruitment_perm_provide_enrollment_status_receive_date,
        A.date_enrollment_status_sent                           AS recruitment_enrollment_status_send_date
    FROM adrc.transfer_subject AS A
    LEFT JOIN enum_referral_src AS B ON A.recruitment_referral_source = B.enum
    LEFT JOIN enum_facilitating_program AS C ON A.facilitatingProgram = C.enum
    ORDER BY subject_rec_id
-- ) AS tmp
;
```

> Query OK, 11371 rows affected (1 min 5.65 sec)  
> Records: 11371 Duplicates: 0 Warnings: 0

## tbl_recruitment_med_record

AccessDB `tbl_recruitment_med_record_request` table transfered over as
`transfer_med_record`.

Noticed `tbl_recruitment_med_reord_request` has a few instances where either the request hasn't been sent yet (sent = b'0') or the request date is NULL, and yet there is still a response

Here's some SQL queries showcasing the issue, along with some commentary:

First, notice there are no NULL request_sent values

```
mysql> select count(*) FROM transfer_med_record WHERE recruitment_med_record_request_sent IS NULL;
+----------+
| count(*) |
+----------+
|        0 |
+----------+
1 row in set (0.00 sec)
```

The next query shows the existance of (195) responses without requests (
only showing the last few results):

```
mysql> select recruitment_med_record_response_date resp_date, recruitment_med_record_request_date req_date, (recruitment_med_record_request_sent = b'1') sent FROM transfer_med_record WHERE (recruitment_med_record_request_date IS NULL OR recruitment_med_record_request_sent = b'0') AND recruitment_med_record_response_date IS NOT NULL ORDER BY sent;
...
| 2014-04-07 00:00:00 | NULL                |    0 |
| 2018-04-23 00:00:00 | 2018-04-06 00:00:00 |    0 |
| 2018-04-20 00:00:00 | 2018-04-19 00:00:00 |    0 |
| 2018-04-20 00:00:00 | 2018-04-19 00:00:00 |    0 |
| 2018-04-23 00:00:00 | 2018-03-05 00:00:00 |    0 |
| 2018-04-23 00:00:00 | 2018-04-23 00:00:00 |    0 |
| 2018-04-23 00:00:00 | 2018-04-23 00:00:00 |    0 |
| 2019-12-24 00:00:00 | 2019-11-26 00:00:00 |    0 |
| 2020-01-23 00:00:00 | NULL                |    0 |
| 2007-03-13 00:00:00 | NULL                |    0 |
| 2007-03-13 00:00:00 | NULL                |    0 |
| 2007-10-02 00:00:00 | NULL                |    1 |
| 2007-10-02 00:00:00 | NULL                |    1 |
+---------------------+---------------------+------+
195 rows in set (0.00 sec)
```

## tbl_staff

AccessDB `tbl_staff` table transferred over as `transfer_staff`.

The `staff_tel_primary` were all 10 digits but they were in different formats.

- "(###) ###-####" as a 14 character string
- "(###) ###-####." as a 15 character string

The rest of the data were either NULL or a 10 character string consisting of just the phone digits.

I converted all of the telephone numbers into the 10 character string format "##########" using the REGEXP_REPLACE to remove any non digit ([^0-9]) values.

```sql
> SELECT LENGTH(tel_primary), COUNT(*) FROM (SELECT REGEXP_REPLACE(staff_tel_primary, '^/d', '') as tel_primary FROM transfer_staff) as A GROUP BY LENGTH(tel_primary);

+---------------------+----------+
| LENGTH(tel_primary) | COUNT(*) |
+---------------------+----------+
|                NULL |      570 |
|                  10 |      793 |
|                  14 |      291 |
|                  15 |        1 |
+---------------------+----------+

> SELECT LENGTH(tel_primary), COUNT(*) FROM (SELECT REGEXP_REPLACE(staff_tel_primary, '[^0-9]', '') as tel_primary
FROM transfer_staff) as A GROUP BY LENGTH(tel_primary);
+---------------------+----------+
| LENGTH(tel_primary) | COUNT(*) |
+---------------------+----------+
|                NULL |      570 |
|                  10 |     1085 |
+---------------------+----------+
```

Likewise, the `staff_tel_fax_primary` were mostly 10 digits in different formats as well (except for one invalid 9 digit number). However, this time it was more spread out, so I took a look at the 6 longest

```sql
> select LENGTH(staff_tel_fax_primary), count(*) from transfer_staff GROUP BY LENGTH(staff_tel_fax_primary);
+-------------------------------+----------+
| LENGTH(staff_tel_fax_primary) | count(*) |
+-------------------------------+----------+
|                          NULL |     1075 |
|                            10 |      530 |
|                            14 |       45 |
|                            13 |        1 |
|                            18 |        1 |
|                            12 |        1 |
|                            15 |        1 |
|                             9 |        1 |
+-------------------------------+----------+

>  SELECT staff_tel_fax_primary FROM transfer_staff WHERE LENGTH(staff_tel_fax_primary) IN (13, 18, 12, 15, 9);
+-----------------------+
| staff_tel_fax_primary |
+-----------------------+
| (951) 6962939         |
| (530) 823-8726��      |
| 480-614-6333          |
| (619) 691-5354        |
| 858554612             |
+-----------------------+

> SELECT LENGTH(staff_tel_fax_primary), COUNT(*) FROM (SELECT REGEXP_REPLACE(staff_tel_fax_primary, '[^0-9]', '') AS staff_tel_fax_primary FROM transfer_staff) as A GROUP BY LENGTH(staff_tel_fax_primary);
+-------------------------------+----------+
| LENGTH(staff_tel_fax_primary) | COUNT(*) |
+-------------------------------+----------+
|                          NULL |     1075 |
|                            10 |      579 |
|                             9 |        1 |
+-------------------------------+----------+

> SELECT staff_tel_fax_primary FROM (SELECT REGEXP_REPLACE(staff_tel_fax_primary, '[^0-9]', '') AS staff_tel_fax_primary FROM transfer_staff) as A WHERE staff_tel_fax_primary IS NOT NULL ORDER BY LENGTH(staff_tel_fax_primary) ASC LIMIT
 6;
+-----------------------+
| staff_tel_fax_primary |
+-----------------------+
| 858554612             |
| 8582461287            |
| 8583128460            |
| 6195433648            |
| 6195437128            |
| 8586576133            |
+-----------------------+
```

However, as you can see above, there was an invalid 9 digit number that wasn't transformed properly by this conversion.

Also noted med_record table containing entries with missing staff_id and/or subject_ids:

- NULL staff: 159
- NULL subject: 15
- NULL both: 2

The following queries illustrate the issue:

```sql
> SELECT staff_id, count(*) from tbl_recruitment_med_record group by staff_id having count(*) > 8;
+----------+----------+
| staff_id | count(*) |
+----------+----------+
|     NULL |      159 |
|       44 |       34 |
|     1337 |       10 |
|     1432 |        9 |
|     1464 |       49 |
|     1612 |        9 |
|     1728 |       16 |
|     1858 |       14 |
+----------+----------+

> SELECT subject_id, count(*) from tbl_recruitment_med_record group by subject_id having count(*) > 8;
+------------+----------+
| subject_id | count(*) |
+------------+----------+
|       NULL |       15 |
|          1 |       60 |
+------------+----------+

> SELECT subject_id, staff_id, count(*) from tbl_recruitment_med_record where subject_id is null and staff_id is null group by subject_id, staff_id;
+------------+----------+----------+
| subject_id | staff_id | count(*) |
+------------+----------+----------+
|       NULL |     NULL |        2 |
+------------+----------+----------+

> SELECT id, subject_id, staff_id FROM tbl_recruitment_med_record WHERE subject_id IS NULL AND staff_id IS NULL;
+-----+------------+----------+
| id  | subject_id | staff_id |
+-----+------------+----------+
| 612 |       NULL |     NULL |
| 801 |       NULL |     NULL |
+-----+------------+----------+
```

[1]: ./frm-transfer.md#transfer-procedure
[2]: ../../adrc-db/sql/init/01_tbl_subject.sql
[3]: ../../adrc-db/sql/scripts/run-query.ps1
[4]: ../../adrc-db/sql/scripts/connect-sql.ps1
[5]: ../../adrc-db/.env
[6]: ./table-notes.md#initial-transfer-via-odbc
[7]: ../../adrc-db/sql/queries/subject_recruitment_transfer.sql
[8]: ../../adrc-db/sql/queries/recruitment_med_record_transfer.sql
[9]: ../../adrc-db/sql/queries/
