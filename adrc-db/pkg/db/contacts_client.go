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

var contactsQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", contactsSelectClause, contactsTablename, orderClause)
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

func (client contactsClient) readByID(id int64) (domain.Contacts, error) {
	contacts := domain.Contacts{}

	err := client.DBClient.DB().Get(&contacts, contactsQueryByID, id)

	return contacts, err
}

func (client contactsClient) Update(id int64, contacts domain.Contacts, fields []string) (domain.Contacts, error) {
	if len(fields) == 0 {
		return client.readByID(id)
	}

	query := CreateUpdateQuery(contactsTablename, contacts, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyContacts := domain.Contacts{}

	contacts.ID = id
	if _, err := tx.NamedExec(query, contacts); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return emptyContacts, fmt.Errorf("UPDATE critical error on contacts! Unable to rolback, error: %s", rollbackErr)
		}
		return emptyContacts, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", contactsTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyContacts, fmt.Errorf("UPDATE failure on contacts! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)
}

// Create implements domain.ContactsAccessor.
// Return ID of contacts inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client contactsClient) Create(contacts domain.Contacts) (int64, error) {
	var id int64
	tx := client.DBClient.DB().MustBegin()

	query := CreateInsertQuery(contactsTablename, contacts)
	namedStmt, err := tx.PrepareNamed(query)
	if err != nil {
		return -1, fmt.Errorf("contactsClient.Create error w/ PrepareNamed for [%s] : %s", query, err)
	}

	if err := namedStmt.Get(&id, contacts); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			return -1, fmt.Errorf("contactsClient.Create executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
		}
		return -1, fmt.Errorf("contactsClient.Create executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return -1, fmt.Errorf("contactsClient.Create commit transaction error: %s", commitErr)
	}

	return id, nil
}

// Need to test
// DeleteByID implements domain.ContactsAccessor.
// DeleteByID entry from Contacts table by ID.
// Return error if deletion is unsuccessful.
func (client contactsClient) DeleteByID(id int64) error {
	return client.DBClient.DeleteByID(id, contactsTablename)
}
