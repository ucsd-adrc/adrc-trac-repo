package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const contactsTablename = `tbl_subject_contacts`
const contactsSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	A.subject_id,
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
	include_in_email_blasts,
	address_street1,
	address_street2,
	address_city,
	address_state,
	address_zip,
	has_different_mailing_address,
	mailing_address_street1,
	mailing_address_street2,
	mailing_address_city,
	mailing_address_state,
	mailing_address_zip,
	comment,
	email_primary,
	email_secondary,
	phone_primary,
	phone_primary_mobile,
	phone_alt,
	phone_alt_mobile,
	CASE
		WHEN EXISTS (
			SELECT 1
			FROM tbl_subject_contacts
			WHERE subject_id = A.subject_id
				AND contact_type in ('Informant', 'Subject')
				AND agree_contact_for_scheduling_combo = 'Yes'
		) OR contact_type = 'Autopsy Contact'
		THEN true
		ELSE false
	END AS valid
`

var contactsQueryByID = fmt.Sprintf("%s\nFROM %s A\nWHERE id = $1\n%s", contactsSelectClause, contactsTablename, orderClause)
var contactsQueryBySubjectID = fmt.Sprintf("%s\nFROM %s A\nWHERE A.subject_id = $1\n%s", contactsSelectClause, contactsTablename, orderClause)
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
	logger.DBLogger.Info("Start", "service", "contactsClient", "function", "contactsClient.ReadBySubjectID")

	contacts := []domain.Contacts{}

	err := client.DBClient.DB().Select(&contacts, contactsQueryBySubjectID, subjId)

	if err != nil {
		logger.DBLogger.Error("Error on contactsClient.DBClient.DB().Select()", slog.Group(
			"params",
			"contacts", &contacts,
			"contactsQueryBySubjectID", contactsQueryBySubjectID,
			"subjId", subjId), "error", err.Error(), "service", "contactsClient", "function", "contactsClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.ReadBySubjectID")

	return contacts, err
}

func NewContactsClient(msc domain.DBAccessor) domain.ContactsAccessor {
	return contactsClient{
		DBClient: msc,
	}
}

func (client contactsClient) GetTableCount() (int64, error) {
	logger.DBLogger.Info("Start", "service", "contactsClient", "function", "contactsClient.GetTableCount")

	var count int64

	err := client.DBClient.DB().Get(&count, contactsQueryCount)

	if err != nil {
		logger.DBLogger.Error("Error on contactsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"count", &count,
			"contactsQueryCount", contactsQueryCount), "error", err.Error(), "service", "contactsClient", "function", "contactsClient.GetTableCount")
	}

	logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.GetTableCount")

	return count, err
}

func (client contactsClient) GetMaxID() (int64, error) {
	logger.DBLogger.Info("Start", "service", "contactsClient", "function", "contactsClient.GetMaxID")

	var id int64

	err := client.DBClient.DB().Get(&id, contactsQueryMaxID)

	if err != nil {
		logger.DBLogger.Error("Error on contactsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"id", &id,
			"contactsQueryMaxID", contactsQueryMaxID), "error", err.Error(), "service", "contactsClient", "function", "contactsClient.GetMaxID")
	}

	logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.GetMaxID")

	return id, err
}

func (client contactsClient) readByID(id int64) (domain.Contacts, error) {
	logger.DBLogger.Info("Start", "service", "contactsClient", "function", "contactsClient.readByID")

	contacts := domain.Contacts{}

	err := client.DBClient.DB().Get(&contacts, contactsQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on contactsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"contacts", &contacts,
			"contactsQueryByID", contactsQueryByID,
			"id", id), "error", err.Error(), "service", "contactsClient", "function", "contactsClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.readByID")

	return contacts, err
}

func (client contactsClient) Update(id int64, contacts domain.Contacts, fields []string) (domain.Contacts, error) {
	logger.DBLogger.Info("Start", "service", "contactsClient", "function", "contactsClient.Update")

	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.Update")
		return client.readByID(id)
	}

	query := CreateUpdateQuery(contactsTablename, contacts, fields)
	tx := client.DBClient.DB().MustBegin()

	emptyContacts := domain.Contacts{}

	contacts.ID = id
	if _, err := tx.NamedExec(query, contacts); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on contacts! Unable to rollback", "error", rollbackErr.Error(), "service", "contactsClient", "function", "contactsClient.Update")
			logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.Update")
			return emptyContacts, fmt.Errorf("UPDATE critical error on contacts! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", contactsTablename), "error", err.Error(), "service", "contactsClient", "function", "contactsClient.Update")
		logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.Update")
		return emptyContacts, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", contactsTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on contacts! Unable to complete transactions", "error", commitErr.Error(), "service", "contactsClient", "function", "contactsClient.Update")
		logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.Update")
		return emptyContacts, fmt.Errorf("UPDATE failure on contacts! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.Update")
	return client.readByID(id)
}

// Create implements domain.ContactsAccessor.
// Return ID of contacts inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client contactsClient) Create(contacts domain.Contacts) (domain.Contacts, error) {
	logger.DBLogger.Info("Start", "service", "contactsClient", "function", "contactsClient.Create")

	emptyContacts := domain.Contacts{}
	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, contacts, map[string][][]string{
		contactsTablename: {{"id", "id"}},
	}, false)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "contactsClient", "function", "contactsClient.Create")
		logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.Create")
		return emptyContacts, fmt.Errorf("contactsClient.Create: %s", err)
	}

	id := newIDMap[contactsTablename]

	logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.Create")
	return client.readByID(id)
}

// Need to test
// DeleteByID implements domain.ContactsAccessor.
// DeleteByID entry from Contacts table by ID.
// Return error if deletion is unsuccessful.
func (client contactsClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "contactsClient", "function", "contactsClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, contactsTablename)

	if err != nil {
		logger.DBLogger.Error("Error on contactsClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"contactsTablename", contactsTablename), "error", err.Error(), "service", "contactsClient", "function", "contactsClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "contactsClient", "function", "contactsClient.DeleteByID")

	return err
}
