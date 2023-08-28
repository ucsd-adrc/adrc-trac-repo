# Table Transfer Notes

Notes while transfering tables over from accessDB to MySQL server (docker
container).

## Initial transfer via ODBC

Context: Currently all data lies in AccessDB and would like to transfer it
over to MySQL container running w/ exposed port 3306. Verified that port is
accepting connections via a `Test-NetConnection localhost -Port 3306` (pwsh).

Downloaded an ODBC driver and set up ODBC on windows to connect to the MySql
container on localhost:3306 and supplying user, password, and db info. See
[docker-compose.yml](../adrc-backend-api/docker-compose.yml) and
[.env](../adrc-backend-api/.env) file for info.

Navigated to AccessDB tables chose to export table via ODBC. Selected the
ODBC connection set up via the Machine Data Source tab to successfully transfer
data over to MySQL.

While this did copy over the data and set up the table fields with their
appropriate type as set up in AccessDB(e.g. VARCHAR(50)), characteristics
and customizations of the fields were NOT retained. This includes AUTO_INCREMENT,
PRIMARY KEYS, DEFAULT values, and any masks to be applied to fields (e.g.
phone numbers)

See the [following section](#untransferred-constraints) for more information on
some of their fields. Fields will also be included if there are uncertainties
regarding them. This information will be stored under the "additional notes"
column.

Used AccessDB's Database Tools > Relationships diagram. Using "Clear Layout"
and dragging select table onto the view, then clicking "Direct Relationships"
to automatically find all related tables. Performed the ODBC transfer for
all related tables within each "category". These "categories" are Forms on
AccessDB, and pages on the webapp. Some assumptions made were:

- tbl_X corresponds to frm_X
- all related tables to tbl_X belong to category X
- any related table appended with "\_old" is to be replaced by simiarly named
  related table WITHOUT the "\_old" suffix

Now, after transferring each related table within the each "category" (e.g
Staff), I ran the following to create a dump of the data as an SQL file to
avoid having to transfer via ODBC again in the future:

```sh
# Running from within /adrc-backend-api/init

# If running on powershell:
# use "$pwd`:/init" (escape the ":" so it's not mistaken as part of $pwd)
# do not use \, just use Shift+Enter

docker run --rm --network=adrc-net -v "$PWD:/init" -it mysql:8.0.34 \
mysqldump -p -hadrc-db adrc --result-file=/init/init.sql
```

This will prompt for the root password, which you can check and set for
yourself in [.env](../adrc-backend-api/.env). ~~Due to volume binding, the
dump will be found under the [init dir](../adrc-backend-api/init) too.~~

> Edit: please see [new transfer docs](./subject_recruitment.md) for how
> transfers are handled now. The init folder is now populated with scripts to
> initalize application/test DB, tables, triggers, etc.

> Note: If not running as root, there will be an error stating:
>
> ```sh
> mysqldump: Error: 'Access denied; you need (at least one of)
> the PROCESS privilege(s) for this operation' when trying to dump tablespaces`
> ```

Renamed the generic `init.sql` to "category" specific init file -
`staff_init.sql` for example.

Then, proceeded to drop all tables from the `adrc` database and transfer the
next set of tables for the next "category" over. You can run the following
command to get a list of all tables under a database for an easy drop:

```sql
SELECT CONCAT("DROP TABLE ", GROUP_CONCAT(table_name)) AS stmt
FROM information_schema.TABLES
WHERE table_schema = "adrc"
```

You can just copy paste the resulting `stmt` to drop all tables.

## Untransferred Constraints

### Staff

| field name        | data type   | additional notes                      |
| ----------------- | ----------- | ------------------------------------- |
| staff_rec_id      | INT         | AUTO_INCREMENT, NOT NULL, PRIMARY KEY |
| create_date       | DATETIME    | DEFAULT CURRENT_TIMESTAMP             |
| author            | VARCHAR(50) | _how to retrieve?, what if null?_     |
| inactive_date     | DATETIME    | _what to set to?, time needed too?_   |
| staff_type_rec_id | INT         | _foreign key?_                        |
| location_rec_id   | INT         | _foreignt key?_                       |
| staff_url         | URL         | _enforce URL format_                  |
| staff_bio         | MEDIUMTEXT  | _how long?, what encoding?_           |
| staff_picture     | MEDIUMBLOB  | _best way to store img?_              |
| staff_cv          | MEDIUMBLOB  | _best way to store files?_            |
| staff_biosketch   | MEDIUMBLOB  | _best way to store files?_            |

|

Inconsistent VARCHAR(N) values:

- fullname (50) despite lname, fname, mnmae being (255)
- organization (60)
- department (100)
- medical_group (50)
- ucsd_mail_code (50)
- email_primary (255) vs email_alternate (50)

Input Masks:

- staff_tel_primary
- staff_tel_alt1
- staff_tel_alt2
- staff_fax_primary
- staff_fax_alt1
- staff_tel_mobile
- staff_tel_pager

Possible ENUMS:

- outreach_speciality
- outreach_dissemination_status
- ...

Foreign Keys:

- staff_rec_id:staff_rec_id
  - tbl_protocol_investigator
  - tbl_recruitment_med_record_request
  - tbl_protocol_staff_role

Existing Indexes:

- location_rec_id
- ucsd_mail_code
- outreach_rec_id
- staff_rec_id
- staff_cert_HIPAA_Subjects_ID
- staff_cert_HIPAA_subjects_exp_date
- location_rec_id
- staff_type_rec_id (set to location_rec_id for some reason though)

> Notes:
>
> - `VARCHAR` is indexable (use for sorting categories like author), while `TEXT` is not (use for data categoires like bio)
