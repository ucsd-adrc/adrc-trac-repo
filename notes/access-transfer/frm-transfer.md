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

| name             | src         | type    | default value        | events                         | notes / constraints |
| ---------------- | ----------- | ------- | -------------------- | ------------------------------ | ------------------- |
| Text90           | unbound     | TEXT    | setCriteriaSubject() | Performs search                | frontend only       |
| subIdText        | unbound     | INT     | ~~1~~ AUTO_INC       | Type Check + [subIdText][1]    | TODO: bind table    |
| adrcText         | unbound     | INT     | **TBD**              | [adrcText][2]                  | TODO: bind table    |
| subject_fname    | tbl_subject | VCHAR() | placeholder          | Check duplicate full name      | required            |
| subject_mname    | tbl_subject | VCHAR() | placeholder          |                                |                     |
| subject_lname    | tbl_subject | VCHAR() | placeholder          | Check duplicate full name      | required            |
| subject_initials | tbl_subject | VCHAR() | placeholder          | f,m,l dynamically update inits | auto-generated      |

> Generally, noticing there's a lot of `(tbl)_fieldname` naming going on.
>
> If we properly divide fields across tables, we can keep just the `fieldname`
> part of each name

### Changes

- subIdText --> ID
- subject_fname --> fname
- subject_mname --> mname
- subject_lname --> lname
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

| name           | src         | type | default value | events         | notes / constraints                                 |
| -------------- | ----------- | ---- | ------------- | -------------- | --------------------------------------------------- |
| subject_rec_id | tbl_subject | INT  | AUTOINC       | [subIdText][1] | PRIMARY KEY                                         |
| Regtryid       | tbl_subject | INT  |               | [adrcText][2]  | ADRC Longitudinal ID # that links to UDS and charts |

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

## frm_subject-referred_subform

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

## TBD:

- [ ] verify adrcText/subjIdText "bindings"
- [ ] verify understanding of [bookmarking](#advanced-events) is correct
- [ ] verify shortened field names (based off tables) is viable
- [ ] verify tbl_subject.GUID is redundant
- [ ] determine tbl_subject.status ENUM values
- [ ] determine tbl_subject.status value setting in admin is viable

[1]: #subidtextafter
[2]: #adrctextafter
[ms]: https://learn.microsoft.com/en-us/office/vba/api/access.form.bookmark
