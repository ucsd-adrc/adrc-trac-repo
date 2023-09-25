# Overview

Refer to [frm-transfer.md][1] section on "Transfer Procedure" for details on
deciding which fields to extract from AccessDB tables.

Refer to [03_tbl_protocols.sql][2] for an idempotent initialization of the "adrc"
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

## tbl_protocol

### form field selection

| name                            | rename                     | type    | default value | events | notes / constraints |
| ------------------------------- | -------------------------- | ------- | ------------- | ------ | ------------------- |
| protocol_rec_id                 | id                         | INT     | AUTOINC       |        | diff from Combo677  |
| protocol_status                 | status_id                  | INT     |               |        | fkey into combo_tbl |
| protocol_start_date             | start_date                 | DATE    |               |        | required?           |
| protocol_end_date               | end_date                   | DATE    |               |        | requred?            |
| protocol_title                  | title                      | VARCHAR |               |        | max 255?            |
| protocol_abbreviation           | abbreviation               | VARCHAR |               |        | max 255? shorter    |
| protocol_description            | description                | TEXT    |               |        |                     |
| primary_investigator_rec_id     | primary_investigator_id    | INT     |               |        | fkey into tbl_staff |
| secondary_investigator_rec_id   | secondary_investigator_id  | INT     |               |        | fkey into tbl_staff |
| funding_source                  | funding_src_id             |         |               |        | fkey into combo_tbl |
| funding_period_begin            | funding_start_date         | DATE    |               |        |                     |
| funding_period_end              | funding_end_date           | DATE    |               |        |                     |
| grant_number                    |                            | INT     |               |        | ID?                 |
| protocol_ucsd_IRB_Number        | ucsd_IRB_num               | INT     |               |        | ID?                 |
| protocol_ucsd_IRB_submit_date   | ucsd_IRB_submit_date       | DATE    |               |        |                     |
| protocol_ucsd_IRB_approval_date | ucsd_IRB_approval_date     | DATE    |               |        |                     |
| protocol_ucsd_IRB_expire_date   | ucsd_IRB_expire_date       | DATE    |               |        |                     |
| enrollment_period_start_date    | enrollment_start_date      | DATE    |               |        |                     |
| enrollment_period_end_date      | enrollment_end_date        | DATE    |               |        |                     |
| protocol_number_of_subjects     | assigned_subjects_count    | INT     |               |        |                     |
| adrc_enroll_necessary_no        | adrc_enroll_is_necessary   | BOOL    |               |        | fkey into combo_tbl |
| dx_normal                       | subject_dx_normal          | BOOL    |               |        |                     |
| dx_mci                          | subject_dx_mci             | BOOL    |               |        |                     |
| dx_ad                           | subject_dx_ad              | BOOL    |               |        |                     |
| dx_dlb                          | subject_dx_dlb             | BOOL    |               |        |                     |
| dx_pdd                          | subject_dx_pdd             | BOOL    |               |        |                     |
| dx_ftd                          | subject_dx_ftd             | BOOL    |               |        |                     |
| dx_pdmci                        | subject_dx_pdmci           | BOOL    |               |        |                     |
| dx_psp                          | subject_dx_psp             | BOOL    |               |        |                     |
| dx_cbd                          | subject_dx_cbd             | BOOL    |               |        |                     |
| age_min                         | subject_age_min            | DATE    |               |        |                     |
| age_max                         | subject_age_max            | DATE    |               |        |                     |
| mmse_min                        | subject_mmse_min           | DATE    |               |        |                     |
| mmse_max                        | subject_mmse_max           | DATE    |               |        |                     |
| english_only                    | subject_lang_english       | BOOL    |               |        |                     |
| spanish_only                    | subject_lang_spanish       | BOOL    |               |        |                     |
| english_and_spanish             | subject_lang_bilingual     | BOOL    |               |        |                     |
| scannerType                     | scanner_type_id            | INT     |               |        | fkey into combo_tbl |
| scannerLocation                 | scanner_location           | VARCHAR |               |        | 255?                |
| require_blood                   | require_blood_work         | BOOL    |               |        |                     |
| protocol_requires_mri           | require_mri                | BOOL    |               |        |                     |
| require_neuropsych              | require_neuropsych_testing | BOOL    |               |        |                     |
| protocol_requires_lp            | require_lumbar_puncture    | BOOL    |               |        |                     |
| require_pet                     | require_pet_tau            | BOOL    |               |        | PET imaging         |
|                                 | require_pet_amyloid        | BOOL    |               |        |                     |
|                                 | require_skin_biopsy        | BOOL    |               |        |                     |
|                                 | require_brain_autopsy      | BOOL    |               |        |                     |
| require_other                   |                            | BOOL    |               |        |                     |
| require_other_note              |                            | VARCHAR |               |        | 255?                |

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

#### Related tables

There are a few combo tables that are referenced similar to the enum tables like
`adrc.enum_referred_status` defined in [01_tbl_subjects.sql][6]

The following will be created similarly

- combo_protocol_status (list)
- combo_subject_language (Eng, Spn, Eng + Spn)
- combo_scanner_type (1.5, 3T)
- combo_funding_src (list)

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

[1]: .\frm-transfer.md
[2]: ../../adrc-db/sql/init/03_tbl_protocols.sql
[3]: ../../adrc-db/sql/scripts/run-query.ps1
[4]: ../../adrc-db/sql/scripts/connect-sql.ps1
[5]: ../../adrc-db/.env
[6]: ../../adrc-db/sql/init/01_tbl_subject.sql
