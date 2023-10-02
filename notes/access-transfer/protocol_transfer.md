# Overview

Refer to [frm-transfer.md][1] section on "Transfer Procedure" for details on
deciding which fields to extract from AccessDB tables.

Refer to [02_tbl_protocol.sql][2] for an idempotent initialization of the "adrc"
database (if needed) on a local "adrc-sql" docker container hosting a MySQL
server. The sql script also defines the structure of the protocols table the
way it would be used to populate data on the Protocols page.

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

Data is copied from AccessDB to MySQL via the ODBC transfer method described in
[table-notes.md][7]. The transferred data will be referred to as `transfer_protocol` while the initalized table from the [`02_tbl_protocol.sql`][2] will be referred to as `tbl_protocol`.

Data will be transferred frm the `transfer_protocol` copied from AccessDB to the `tbl_protocol` to be used in production via the [protocol_transfer.sql][8] script. This will populate the table with data chosen to be transferred over (based off inspection of form fields in relevant pages). Any reverse referencing to determine combo table IDs from values in the transferred data is done here as well.

## tbl_protocol

### form field selection

| name                            | rename                     | type    | default value | events | notes / constraints |
| ------------------------------- | -------------------------- | ------- | ------------- | ------ | ------------------- |
| protocol_rec_id                 | id                         | INT     | AUTOINC       |        | diff from Combo677  |
| protocol_status                 | status_id                  | INT     |               |        | fkey into combo_tbl |
| protocol_start_date             | start_date                 | DATE    |               |        | required?           |
| protocol_end_date               | end_date                   | DATE    |               |        | requred?            |
| protocol_title                  | title                      | VARCHAR |               |        |                     |
| protocol_abbreviation           | abbreviation               | VARCHAR |               |        |                     |
| protocol_description            | description                | TEXT    |               |        |                     |
| primary_investigator_rec_id     | primary_investigator_id    | INT     |               |        | fkey into tbl_staff |
| secondary_investigator_rec_id   | secondary_investigator_id  | INT     |               |        | fkey into tbl_staff |
| funding_source                  | funding_src_id             |         |               |        | fkey into combo_tbl |
| funding_period_begin            | funding_start_date         | DATE    |               |        |                     |
| funding_period_end              | funding_end_date           | DATE    |               |        |                     |
| grant_number                    | grant_key                  | VARCHAR |               |        | renamed for clarity |
| protocol_ucsd_IRB_Number        | ucsd_IRB_key               | VARCHAR |               |        | name + dirty data   |
| protocol_ucsd_IRB_submit_date   | ucsd_IRB_submit_date       | DATE    |               |        |                     |
| protocol_ucsd_IRB_approval_date | ucsd_IRB_approval_date     | DATE    |               |        |                     |
| protocol_ucsd_IRB_expire_date   | ucsd_IRB_expire_date       | DATE    |               |        |                     |
| enrollment_period_start_date    | enrollment_start_date      | DATE    |               |        |                     |
| enrollment_period_end_date      | enrollment_end_date        | DATE    |               |        |                     |
| protocol_number_of_subjects     | assigned_subjects_count    | INT     |               |        |                     |
| adrc_enroll_necessary_yes       | adrc_enroll_is_necessary   | BOOL    |               |        | fkey into combo_tbl |
| dx_normal                       | subject_dx_normal          | BOOL    |               |        |                     |
| dx_mci                          | subject_dx_mci             | BOOL    |               |        |                     |
| dx_ad                           | subject_dx_ad              | BOOL    |               |        |                     |
| dx_dlb                          | subject_dx_dlb             | BOOL    |               |        |                     |
| dx_pdd                          | subject_dx_pdd             | BOOL    |               |        |                     |
| dx_ftd                          | subject_dx_ftd             | BOOL    |               |        |                     |
| dx_pdmci                        | subject_dx_pdmci           | BOOL    |               |        |                     |
| dx_psp                          | subject_dx_psp             | BOOL    |               |        |                     |
| dx_cbd                          | subject_dx_cbd             | BOOL    |               |        |                     |
| age_min                         | subject_age_min            | INT     |               |        |                     |
| age_max                         | subject_age_max            | INT     |               |        |                     |
| moca_min                        | subject_moca_min           | INT     |               |        |                     |
| moca_max                        | subject_moca_max           | INT     |               |        |                     |
| mmse_min                        | subject_mmse_min           | INT     |               |        |                     |
| mmse_max                        | subject_mmse_max           | INT     |               |        |                     |
| english_only                    | subject_lang_english       | BOOL    |               |        |                     |
| spanish_only                    | subject_lang_spanish       | BOOL    |               |        |                     |
| english_and_spanish             | subject_lang_bilingual     | BOOL    |               |        |                     |
| scannerType                     | scanner_type_id            | INT     |               |        | fkey into combo_tbl |
| scannerLocation                 | scanner_location           | VARCHAR |               |        |                     |
| require_blood                   | require_blood_work         | BOOL    |               |        |                     |
| protocol_requires_mri           | require_mri                | BOOL    |               |        |                     |
| require_neuropsych              | require_neuropsych_testing | BOOL    |               |        |                     |
| protocol_requires_lp            | require_lumbar_puncture    | BOOL    |               |        |                     |
| require_pet                     | require_pet_tau            | BOOL    |               |        | PET imaging         |
|                                 | require_pet_amyloid        | BOOL    |               |        |                     |
|                                 | require_skin_biopsy        | BOOL    |               |        |                     |
|                                 | require_brain_autopsy      | BOOL    |               |        |                     |
| require_other                   |                            | BOOL    |               |        |                     |
| require_other_note              |                            | VARCHAR |               |        |                     |

#### Field notes

- investigator (primary+secondary): "\[last\], \[first\] \[credential\]"
- protocol_title can be wrapped into the searchbar on the frontend
- funding_source seems to be a combo ID that's missing it's table
- protocol_number_of_subjects could be a separate query rather than a field
- adrc_enroll_necessary_no/adrc_enroll_necessary_yes consolidated into a single field (combo id)
- english_only, spanish_only, english_and_spanish can be consolidated into a single field (combo id)
- require_pet - was requested to create separate PET Tau vs PET Amyloid fields. Which one did the existing PET field go to?
- How to more efficiently represent select-multi fields? (check all that apply)
  - dx\_\[diagnosis here\]: Protocol Data Subject Diagnosis (should this even be here?)
  - require\_\[required procedure\]: Protocol Data Study Procedured
  - difficult to handle select-multi as a combo (exponentially increasing combinations)
  - lazy/current soln: separate fields for option ([]BOOL)
- protocol_ucsd_IRB_Number seems like uses alphnumberic keys, renamed for clarity
  - see [Access -> MySql](#access---mysql) below for details
- grant_number is similarly named despite being alphanumeric, renamed for clarity
- assigned_query_count could be a separate query as opposed to a separate field

#### Related tables

There are a few combo tables that are referenced similar to the enum tables like
`adrc.enum_referred_status` defined in [01_tbl_subjects.sql][6]

The following will be created similarly

- transfer: combo_protocol_status (list)
- ~~create: combo_subject_language (Eng, Spn, Eng + Spn)~~
  > still debating this for now. transferring multi-select --> combo is hard
- create: combo_scanner_type (1.5, 3T)
- create: combo_funding_src (list)

#### Untransferred fields

Combo675 (Find by Title)

- used as a searchbar
- could be useful to define <datalist> to implement browser search suggestions

Combo677 (Find by ID)

- similarly used as a searchbar
- similar to lookupByADRC / lookupByID in top of subjects page

### Access -> MySQL

AccessDB `tbl_protocol` table transferred over as `transfer_protocol`.

The following will be a thread of issues noticed during data transfer:

Some entries check off more than one of what are supposed to be exclusive vals:

```sql
mysql> SELECT
    english_only,
    spanish_only,
    english_and_spanish
FROM adrc.transfer_protocol
WHERE
    (english_only = 0x01 AND spanish_only = 0x01) OR
    (english_only = 0x01 AND english_and_spanish = 0x01) OR
    (spanish_only = 0x01 AND english_and_spanish = 0x01);
+----------------------------+----------------------------+------------------------------------------+
| english_only               | spanish_only               | english_and_spanish                      |
+----------------------------+----------------------------+------------------------------------------+
| 0x01                       | 0x00                       | 0x01                                     |
| 0x01                       | 0x00                       | 0x01                                     |
| 0x01                       | 0x00                       | 0x01                                     |
| 0x01                       | 0x01                       | 0x01                                     |
| 0x01                       | 0x00                       | 0x01                                     |
| 0x00                       | 0x01                       | 0x01                                     |
| 0x01                       | 0x01                       | 0x01                                     |
| 0x01                       | 0x00                       | 0x01                                     |
| 0x01                       | 0x01                       | 0x01                                     |
| 0x01                       | 0x00                       | 0x01                                     |
| 0x01                       | 0x00                       | 0x01                                     |
+----------------------------+----------------------------+------------------------------------------+
11 rows in set (0.00 sec)
```

I'm not quite sure what the IRB number is, but some of the entries are def not
numbers. Maybe it's an alphanumeric key?

The "Zlatar" one seems like a misinput:

```sql
> select protocol_title, protocol_abbreviation, protocol_ucsd_IRB_Number from adrc.transfer_protocol WHERE protocol_ucsd_IRB_Number LIKE 'Zlatar%'\G
*************************** 1. row ***************************
          protocol_title: Zlatar-Subjective Cognitive Decline (SCD) in older latinos R01
   protocol_abbreviation: Zlatar-Subjective Cognitive Decline (SCD) R01
protocol_ucsd_IRB_Number: Zlatar-Subjective Cognitive Decline (SCD) R01
1 row in set (0.00 sec)
```

```sql
> select distinct protocol_ucsd_IRB_Number  from adrc.transfer_protocol WHERE protocol_ucsd_IRB_Number IS NOT NULL;
+-----------------------------------------------+
| protocol_ucsd_IRB_Number                      |
+-----------------------------------------------+
| 171020                                        |
| 090239                                        |
| 060371/100153                                 |
| 080152                                        |
| 101606                                        |
| 100419                                        |
| 101400                                        |
| 070608                                        |
| 110943                                        |
| 0713285                                       |
| 11719                                         |
| 20096                                         |
| 110584                                        |
| 080012                                        |
| 110445                                        |
| 121355                                        |
| 121189                                        |
| 121643                                        |
| 101562                                        |
| H130022                                       |
| 080360                                        |
| 130731                                        |
| 131334                                        |
| 131443                                        |
| 130833                                        |
| 131428                                        |
| 140191                                        |
| 101789                                        |
| 141049                                        |
| 140789                                        |
| 141386                                        |
| 1008877                                       |
| 140445                                        |
| H140057                                       |
| 151102                                        |
| 140889                                        |
| 160195                                        |
| ABM1024                                       |
| 151278                                        |
| 161200                                        |
| 151037                                        |
| H160022                                       |
| 170488                                        |
| 161829                                        |
| VD-178-0418                                   |
| 171823                                        |
| 172019                                        |
| NA                                            |
| H170028                                       |
| H160090                                       |
| 120193                                        |
| 172053                                        |
| 170289                                        |
| 181255                                        |
| 191455                                        |
| 200383                                        |
| 200750                                        |
| 182152                                        |
| 180753                                        |
| 180250                                        |
| 180579                                        |
| 200174                                        |
| 202063                                        |
| 210197                                        |
| Zlatar-Subjective Cognitive Decline (SCD) R01 |
| 201172                                        |
| 200335                                        |
| 8535                                          |
| 804677                                        |
+-----------------------------------------------+
69 rows in set (0.00 sec)
```

[1]: .\frm-transfer.md
[2]: ../../adrc-db/sql/init/02_tbl_protocol.sql
[3]: ../../adrc-db/sql/scripts/run-query.ps1
[4]: ../../adrc-db/sql/scripts/connect-sql.ps1
[5]: ../../adrc-db/.env
[6]: ../../adrc-db/sql/init/01_tbl_subject.sql
[7]: ./table-notes.md#initial-transfer-via-odbc
[8]: ../../adrc-db/sql/queries/protocol_transfer.sql

## tbl_protocol_subject

Protocol Subject tab consists of a single table whose fields are supplied from
the following query:

```sql
SELECT
    tbl_recruitment.date_initial_contact,
    tbl_subject_referred.subject_rec_id,
    tbl_subject.regtryid,
    tbl_subject.subject_fname,
    tbl_subject.subject_lname,
    tbl_subject.subject_demographic_hispanic,
    tbl_subject.subject_demographic_language_1,
    IIf(tbl_subject.lstdx Is Not Null,
      tbl_subject.lstdx,
      tbl_subject_screen.contact_dx
    ) AS clinical_impression,
    tbl_subject_referred.status,
    tbl_subject_referred.status_reason,
    tbl_subject_referred.protocol_rec_id,
    tbl_subject_referred.status_date,
    tbl_subject_referred.status_comment,
    tbl_recruitment.RefPhysician,
    tbl_recruitment.recruitment_referral_source,
    tbl_subject_referred.protocol_id
FROM
  (
    (
      tbl_subject_referred LEFT JOIN
      tbl_subject ON tbl_subject_referred.subject_rec_id = tbl_subject.subject_rec_id
    ) LEFT JOIN
    tbl_recruitment ON tbl_subject_referred.subject_rec_id = tbl_recruitment.subject_rec_id
  ) LEFT JOIN
  tbl_subject_screen ON tbl_subject_referred.subject_rec_id = tbl_subject_screen.subject_rec_id;
```

> Ok wow, this looks like quite the doozy to work through. I'll have to check if
> the existing subject and recruitment table has all the necessary data and update
> them otherwise.
>
> If the otherwise happens, I'll also need to reorganize how these notes are kept
> since discovery of field uses in other forms might cause the notes on table during
> earlier forms to be outdated.
>
> Hmm. Difficult to say right now, will figure it out after this one.
