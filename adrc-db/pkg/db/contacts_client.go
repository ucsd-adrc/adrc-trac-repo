package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const contactsTablename = `tbl_subject_contacts`
const contactsSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	COALESCE(subject_id, 0) AS subject_id,
	COALESCE(contact_type, '') AS contact_type,
	COALESCE(relationship_with_subject, '') AS relationship_with_subject,
	live_with_subject,
	COALESCE(mailing_address, '') AS mailing_address,
	COALESCE(contact_for_scheduling, '') AS contact_for_scheduling,
	autopsy_contact,
	COALESCE(first_name, '') AS first_name,
	COALESCE(middle_name, '') AS middle_name,
	COALESCE(last_name, '') AS last_name,
	COALESCE(salutation, '') AS salutation,
	COALESCE(salutation_2, '') AS salutation_2,
	include_in_email_blasts,
	COALESCE(address_street1, '') AS address_street1,
	COALESCE(address_street2, '') AS address_street2,
	COALESCE(address_city, '') AS address_city,
	COALESCE(address_state, '') AS address_state,
	COALESCE(address_zip, '') AS address_zip,
	COALESCE(email_primary, '') AS email_primary,
	COALESCE(email_secondary, '') AS email_secondary,
	COALESCE(tel_home, '') AS tel_home,
	COALESCE(tel_work, '') AS tel_work,
	COALESCE(tel_mobile, '') AS tel_mobile,
	COALESCE(tel_other, '') AS tel_other,
	COALESCE(preferred_phone, '') AS preferred_phone,
	COALESCE(comment, '') AS comment
`

var contactsQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", contactsSelectClause, contactsTablename, orderClause)
var contactsfullQueryBySubjectID = `
SELECT
	id,
	create_date,
	create_by,
	COALESCE(subject_id, 0) AS subject_id,
	COALESCE(contact_type, '') AS contact_type,
	COALESCE(relationship_with_subject, '') AS relationship_with_subject,
	live_with_subject,
	COALESCE(mailing_address, '') AS mailing_address,
	COALESCE(contact_for_scheduling, '') AS contact_for_scheduling,
	autopsy_contact,
	COALESCE(first_name, '') AS first_name,
	COALESCE(middle_name, '') AS middle_name,
	COALESCE(last_name, '') AS last_name,
	COALESCE(salutation, '') AS salutation,
	COALESCE(salutation_2, '') AS salutation_2,
	include_in_email_blasts,
	COALESCE(address_street1, '') AS address_street1,
	COALESCE(address_street2, '') AS address_street2,
	COALESCE(address_city, '') AS address_city,
	COALESCE(address_state, '') AS address_state,
	COALESCE(address_zip, '') AS address_zip,
	COALESCE(email_primary, '') AS email_primary,
	COALESCE(email_secondary, '') AS email_secondary,
	COALESCE(tel_home, '') AS tel_home,
	COALESCE(tel_work, '') AS tel_work,
	COALESCE(tel_mobile, '') AS tel_mobile,
	COALESCE(tel_other, '') AS tel_other,
	COALESCE(preferred_phone, '') AS preferred_phone,
	COALESCE(comment, '') AS comment
FROM 		tbl_subject_contacts
WHERE 		subject_id = $1
ORDER BY 	id
`
var contactsQueryCount = fmt.Sprintf(`
SELECT COUNT(id)
FROM %s
`, contactsTablename)
var contactsQueryMaxID = fmt.Sprintf(`
SELECT MAX(id)
FROM %s
`, contactsTablename)

type contactsClient struct {
	DBClient domain.DBAccessor
}

// ReadByID implements domain.ContactsAccessor.
// Return Contacts entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client contactsClient) ReadBySubjectID(subjId int64) ([]domain.Contacts, error) {
	contacts := []domain.Contacts{}

	err := client.DBClient.DB().Select(&contacts, contactsfullQueryBySubjectID, subjId)

	return contacts, err
}

func NewContactsClient(msc domain.DBAccessor) domain.ContactsAccessor {
	return contactsClient{
		DBClient: msc,
	}
}

func (client contactsClient) GetTableCount() (int64, error) {
	var count int64

	err := client.DBClient.DB().Get(&count, contactsQueryCount)

	return count, err
}

func (client contactsClient) GetMaxID() (int64, error) {
	var id int64

	err := client.DBClient.DB().Get(&id, contactsQueryMaxID)

	return id, err
}
