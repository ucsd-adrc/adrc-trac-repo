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

| name                          | rename                    | type    | default value | events | notes / constraints |
| ----------------------------- | ------------------------- | ------- | ------------- | ------ | ------------------- |
| protocol_rec_id               | id                        | INT     | AUTOINC       |        | diff from Combo677  |
| protocol_status               | status                    | INT     |               |        | fkey into combo_tbl |
| protocol_start_date           | start_date                | DATE    |               |        | required?           |
| protocol_end_date             | end_date                  | DATE    |               |        | requred?            |
| protocol_title                | title                     | VARCHAR |               |        | max 255?            |
| protocol_abbreviation         | abbreviation              | VARCHAR |               |        | max 255? shorter    |
| protocol_description          | description               | TEXT    |               |        |                     |
| primary_investigator_rec_id   | primary_investigator_id   | INT     |               |        | fkey into tbl_staff |
| secondary_investigator_rec_id | secondary_investigator_id | INT     |               |        | fkey into tbl_staff |
| funding_source                | funding_src_id            |         |               |        | missing combo?      |
| funding_period_begin          | funding_start_date        | DATE    |               |        |                     |
| funding_period_end            | funding_end_date          | DATE    |               |        |                     |
| grant_number                  | grant_number              | INT     |               |        | ID?                 |

#### Field notes

- investigator (primary+secondary): "\[last\], \[first\] \[credential\]"
- protocol_title can be wrapped into the searchbar on the frontend
- funding_source seems to be a

#### Related tables

There are a few combo tables that are referenced similar to the enum tables like
`adrc.enum_referred_status` defined in [01_tbl_subjects.sql][6]

The following will be created similarly

- combo_protocol_status
-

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

[1]: .\frm-transfer.md
[2]: ../../adrc-db/sql/init/03_tbl_protocols.sql
[3]: ../../adrc-db/sql/scripts/run-query.ps1
[4]: ../../adrc-db/sql/scripts/connect-sql.ps1
[5]: ../../adrc-db/.env
[6]: ../../adrc-db/sql/init/01_tbl_subject.sql
