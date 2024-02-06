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
	subject_id,
	contact_type,
	relationship_with_subject,
	live_with_subject,
	is_mailing_address_combo,
	agree_contact_for_scheduling_combo,
	autopsy_contact,
	first_name,
	middle_name,
	last_name,
	salutation,
	salutation_2,
	include_in_email_blasts,
	address_street1,
	address_street2,
	address_city,
	address_state,
	address_zip,
	comment,
	email_primary,
	email_secondary,
	tel_home,
	tel_work,
	tel_mobile,
	tel_other,
	preferred_phone
`

var contactsQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", contactsSelectClause, contactsTablename, orderClause)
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

	err := client.DBClient.DB().Select(&contacts, contactsQueryBySubjectID, subjId)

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
