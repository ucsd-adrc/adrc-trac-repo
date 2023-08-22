# Transfer Procedure

Following the Tables & Queries meeting on 8/15/23 @1-2PM, the reccomended approach to transferring data from AccessDB to MySQL will be:

1. Open up Design View for select Form

   ![](images/2023-08-15-17-53-48.png)

   ![](images/2023-08-15-17-54-18.png)

2. Toggle Property Sheet side menu (found under the Form Design tab)

   ![](images/2023-08-15-17-55-15.png)

   ![](images/2023-08-15-17-54-45.png)

3. Note the fields used for each Form field via the Tab Order button.

   ![](images/2023-08-15-17-56-10.png)

4. Use the "Data" tab under Property Sheets to figure out the field's source

   > Due to changes in the frontend, will also need to refer back to current
   > frontend implementation to double check what fields are still required

   > Note, in the event of linking from external tables,,, there will be a
   > good deal of developer discretion in choosing to consolidate auxiliary
   > tables into the main table
   >
   > This is due to a number of reasons, of which include:
   >
   > - Limitation of AccessDB. The limit on number of fields for a table required auxiliary
   > - Unmanaged outgrowth of AccessDB has led to quite a bit of unneeded fields, tables, and queries.
   >
   > Do keep in mind that there are also a fair number of reasons to keep the data separated, of which include:
   >
   > - Standard relational practice aims to reduce redundant data by separating information into subject-based tables

   ![](images/2023-08-15-17-56-22.png)

5. Use the "Event" tab under Property Sheets to find any field events that
   might be triggered by changes to those fields.

   > Even if not implemented right away, keeping notes of such required events
   > is important.

6. Use the info gathered from step 4 to create tables within MySQL to handle
   the any required interaction on the frontend.

   > Note: It may be beneficial to keep docs to track the data models used by
   > the backend

# frm_subject

Contains the "header" information such as Name, Search, Navigation, etc.

The tabs are kept as subforms that are displayed within the main subject form.

## frm_top_level

### Fields Table

| name             | rename      | src         | type    | default value        | events                       | notes / constraints |
| ---------------- | ----------- | ----------- | ------- | -------------------- | ---------------------------- | ------------------- |
| Text90           |             | unbound     | TEXT    | setCriteriaSubject() | Performs search              | frontend only       |
| subIdText        |             | unbound     | INT     | ~~1~~ AUTO_INC       | Type Check + [subIdText][1]  | TODO: bind table    |
| adrcText         |             | unbound     | INT     | **TBD**              | [adrcText][2]                | TODO: bind table    |
| subject_fname    | first_name  | tbl_subject | VCHAR() | placeholder          | Check duplicate full name    | required            |
| subject_mname    | middle_name | tbl_subject | VCHAR() | placeholder          |                              |                     |
| subject_lname    | last_name   | tbl_subject | VCHAR() | placeholder          | Check duplicate full name    | required            |
| subject_initials | initials    | tbl_subject | VCHAR() | placeholder          | fml dynamically update inits | auto-generated      |

> Generally, noticing there's a lot of `(tbl)_fieldname` naming going on.
>
> If we properly divide fields across tables, we can keep just the `fieldname`
> part of each name

### Changes

- subIdText --> id
- subject_fname --> first_name
- subject_mname --> middle_name
- subject_lname --> last_name
- subject_initials -> initials

### Advanced Events

Some of the events are a little too complicated to be described in a single
table cell and are instead described down here.

[Bookmarking explained by MS VBA docs][ms]. From this doc, it seems like this
bookmarking method is used to update any fields that serve as an index into
the table. Also noted that the form fields that used Bookmarking updates were
unbound.

> Thoughts: would be simpler to bind as Read-Only fields

The field "bindings" discovered so far seem to be:

- subIdText --> subject_rec_id
- adrcText --> Regtryid

| name           | rename    | src         | type | default value | events         | notes / constraints                                 |
| -------------- | --------- | ----------- | ---- | ------------- | -------------- | --------------------------------------------------- |
| subject_rec_id | id        | tbl_subject | INT  | AUTOINC       | [subIdText][1] | PRIMARY KEY                                         |
| Regtryid       | regtry_id | tbl_subject | INT  |               | [adrcText][2]  | ADRC Longitudinal ID # that links to UDS and charts |

#### subIdTextAfter

```vb
'KEEP
' Catches update event for subject_rec_id text edit.
' Limitation: requires other functions to update the text edit
Private Sub subidText_AfterUpdate()
    Dim rs As Object

    Set rs = Me.Recordset.Clone
    rs.FindFirst "[subject_rec_id] = " & Me!subidText
    If Not rs.EOF Then Me.Bookmark = rs.Bookmark

    ' Seemingly equivalent to
    ' -----------------------
    ' adrcText = [Regtryid]
    ' If Not CStr([]) = Me!subidText Then
    '   <rest of Else block here>
    If CStr([subject_rec_id]) = Me!subidText Then
        adrcText = [Regtryid]
    Else
        Beep
        MsgBox "Invalid Subject ID : " & Me!subidText, vbInformation, "Data Unavailable"
        subidText = [subject_rec_id]
        adrcText = [Regtryid]
    End If
    checkStatus
End Sub
```

#### adrcTextAfter

```vb
'KEEP
' Catches update event for protocol_number_assigned text edit.
' Limitation: requires other functions to update the text edit
Private Sub adrcText_AfterUpdate()
    Dim rs As Object

adrcText_BeforeUpdate (False)

    Set rs = Me.Recordset.Clone
    rs.FindFirst "[Regtryid] = " & Me!adrcText
    If Not rs.EOF Then Me.Bookmark = rs.Bookmark
    If CStr([Regtryid]) = Me!adrcText Then
        subidText = [subject_rec_id]
    Else
        Beep
        MsgBox "Invalid ADRC # : " & Me!adrcText, vbInformation, "Data Unavailable"
        subidText = [subject_rec_id]
        adrcText = [Regtryid]
    End If
    checkStatus
End Sub
```

## frm_subject_recruitment_subform

Referral Source section:

| name                | rename               | src             | type     | default value | events             | notes / constraints    |
| ------------------- | -------------------- | --------------- | -------- | ------------- | ------------------ | ---------------------- |
| ExcludeAll          | exclude_all_protocol | tbl_recruitment | BOOL     | False         | toggle excludeDate | _point to tblReal?_    |
| real_date           | exclude_all_date     |                 | DATETIME |               |                    | _separate table?_      |
| real_reason         | exclude_all_reason   |                 | TEXT     |               |                    | _separate table?_      |
| r_referral_source   | referral_source      | combo           |          |               |                    | _hardcode?_            |
| r_referral_nonprof  | referral_is_nonprof  | "combo"         | BOOL     |               |                    | _comboYesNo..._        |
| facilitatingProgram | facilitating_program | combo           |          |               |                    |                        |
| RefPhysician        | referrer_name        | see query below |          |               |                    |                        |
| r_referral_comment  | referral_comment     | tbl_recruitment | TEXT     |               |                    |                        |
| r_comments          | comments             | tbl_recruitment | TEXT     |               |                    | _date when contacted?_ |

> real -> r recruitment_excluded_all_protocols  
> r -> recruitment

Medical Records section:

| name               | rename                                      | src             | type     | default value | events | notes / constraints |
| ------------------ | ------------------------------------------- | --------------- | -------- | ------------- | ------ | ------------------- |
| rec_packetmailed_1 | rec_packet_mailed_1                         | tbl_recruitment | DATETIME |               |        |                     |
| rec_packetmailed_2 | rec_packet_mailed_2                         | tbl_recruitment | DATETIME |               |        |                     |
| rec_signedauthrcvd | rec_signed_auth_received                    | tbl_recruitment | DATETIME |               |        |                     |
| date_ppesr         | perm_provide_enrollment_status_receive_date | tbl_recruitment | DATETIME |               |        |                     |
| date_ess           | enrollment_status_send_date                 | tbl_recruitment | DATETIME |               |        |                     |

> rec -> record  
> ppesr -> permission_provide_enrollment_status_received  
> ess -> enrollment_status_sent

Removed Fields:

- date_initial_contact
- Date_LatestContact
- Person_Interviewed
- map_date_map_assigned
- PhoneConsentReg

Combos:

- r_referral_source: "Health Care Provider";"Health Association (e.g., Alzheimer's Association, Alzheimer's San Diego, Southern Caregiver Resource Center) ";"ADRC Media (e.g. Website, Social Media, Newsletter, Ad)";"non-ADRC Media (e.g. TV, newspaper, radio)";"Community Event (e.g., Memory Screening Day, Health Fair, Education Program)";"ADRC Paricipant";"Promotores";"Other Research Study";"Refresh Outreach";"Other"
- r_refferal_nonprof:

  | rec_id | facilitating_program        |
  | ------ | --------------------------- |
  | 1      | Meet and Greet              |
  | 2      | QOL-activity program        |
  | 3      | QOL-support group           |
  | 4      | Memory Screening - La Jolla |
  | 5      | Memory Screening - Off Site |
  | 6      | SMART                       |
  | 7      | MAP                         |
  | 8      | UCSD Memory Clinic          |

- RefPhyscian is sourced from the following query:

```sql
SELECT tbl_staff.staff_lname & ", " & [staff_fname] & " " & [staff_mname] & " " & [staff_credential] AS Name
FROM tbl_staff
WHERE (((tbl_staff.staff_active_ck)=True))
ORDER BY tbl_staff.staff_lname & ", " & [staff_fname] & " " & [staff_mname] & " " & [staff_credential];
```

### Advanced Events

#### mapDateAssignedAfter

```vb
Private Sub txt_map_assigned_date_AfterUpdate()
   Dim new_MAP As String
    If IsNull(Me.map_id) = True Then
        new_MAP = DFirst("next_map_id", "qry_generate_new_map_id")
        Me.map_id.Value = new_MAP
    End If
    If IsNull(Me.map_status_rec_id.Value) = True Then
        Me.map_status_rec_id.Value = 1
    End If
End Sub
```

## frm_subject_recruitment_med_record_request_subform

The table under Subject.Recruitment.Medical Record is another subform

The data is sourced from the following query:

```sql
SELECT
    [staff_lname] & ", " & [staff_fname] & " " & [staff_credential] AS Name,
    *
FROM
    tbl_recruitment_med_record_request
    LEFT JOIN tbl_staff ON tbl_recruitment_med_record_request.staff_rec_id=tbl_staff.staff_rec_id;
```

> Rename to tbl_recruitment_med_record

| name              | rename        | src       | type     | default value | events | notes / constraints |
| ----------------- | ------------- | --------- | -------- | ------------- | ------ | ------------------- |
| Name              |               | query     | VCHAR()  |               |        | _Gen, not stored_   |
| s_organization    | organization  | tbl_staff | VCHAR()  |               |        | _Estimated N=60_    |
| s_rec_id          | staff_id      | tbl_rmrr  | INT      |               |        | Foreign Key only    |
| s_department      | department    | tbl_staff | VCHAR()  |               |        | _Estimated N=100_   |
| subject_rec_id    | subject_id    | tbl_rmrr  | INT      |               |        | Foreign Key only    |
| s_tel_primary     | tel_primary   | tbl_staff | VCHAR()  |               |        | _format prestore_   |
| s_tel_fax_primary | fax_primary   | tbl_staff | VCHAR()  |               |        | _format prestore_   |
| rmrr_sent         | request_sent  | tbl_rmrr  | BOOL     |               |        |                     |
| rmrr_date         | request_date  | tbl_rmrr  | DATETIME |               |        |                     |
| rmrresp_date      | response_date | tbl_rmrr  | DATETIME |               |        |                     |
| rmrr_note         | request_note  | tbl_rmrr  | TEXT     |               |        |                     |

> s -> staff
> rmrr -> recruitment_med_record_request
> rmrresp -> recruitment_med_record_response

Note: Phone numbers will be formatted into E.164 prior to being stored on DB

> VARCHAR(10) assumes US-only 10-digit numbers w/ sep extensions
>
> Also, if it gets too complex (e.g. codes and extensions), can store in a
> separate "phone_numbers" table

## frm_subject-referred_subform

(excluded from frontend)

> should relevant fields still be transferred?

## Other Fields

There are a lot of other fields not included in the forms that are within the
tables. Reasoning for why this might occur inlcude:

- cross-referenced in other forms
- standard relational tables are subject-based and might not be 1-to-1 to forms
- might be used in queries or in report generation

These are the rest of the fields that haven't been mentioned by any `frm`s or
sub-`frm`s yet (to be updated while working through sub-forms):

| name           | type     | default value     | notes / constraints             |
| -------------- | -------- | ----------------- | ------------------------------- |
| create_date    | DATETIME | CURRENT_TIMESTAMP | autogenerated on submit/change  |
| create_by      | VCHAR()  |                   | autogenerated on submit/change  |
| Informant      | INT      |                   | ADRC ID acting as informant for |
| GUID           | VCHAR()  |                   | Globally Unique ID _why?_       |
| subject_status | ENUM     |                   | _enum values in admin?_         |
| adrc           | BOOL     | FALSE             | trigger autoinc on regtry_id    |

> Note: the GUID might be better to use as a pkey, to allow ID to be changed
> Note: easier to keep ID/RegtryID READONLY though

## Field renaming

Generally, the I've found the field names in the AccessDB tables to be:

- inconsistent naming (UPPERCASE, PascalCase, camelCase, lower_snake_case, mixed_Snake_Case)
- redundant with respect to table name (e.g. subject.subject_Initials)

I would like to clean up the field naming and stick to:

- lower_snake case
- field name extends from tbl_name (e.g. subject.initials)

## TBD:

- [ ] verify adrcText/subjIdText "bindings"
- [ ] verify understanding of [bookmarking](#advanced-events) is correct
- [ ] verify renaming fields is ok - shortened field names (based off tables)
- [ ] verify tbl_subject.GUID is redundant
- [ ] determine tbl_subject.status ENUM values
- [ ] determine tbl_subject.status value setting in admin is viable
- [ ] estimate length of text fields and adjust data types accordingly
  > current rule of thumb:
  > VARCHAR(N) for fields you might want to index/search by
  > TEXT for anything else
  > Consider [SO post][1] regarding efficiency
- [ ] verify phone numbers are US only E.164
- [ ] verify tbl_recruitment.nonprof is ComboYesNo,,, field desc says otherwise
- [ ] verify if recruitment to subject mapping. Consolidate into subject if 1:1

[1]: #subidtextafter
[2]: #adrctextafter
[ms]: https://learn.microsoft.com/en-us/office/vba/api/access.form.bookmark
[3]: https://stackoverflow.com/a/23169977
