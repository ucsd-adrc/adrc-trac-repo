package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const contactsLogTablename = `tbl_contacts`

const contactsLogSelectClause = `
SELECT
	id,
	create_date,
	create_by,
	subject_id,
	username,
	date,
	reason,
	result
`

var contactsLogQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = $1\n%s", contactsLogSelectClause, contactsLogTablename, orderClause)
var contactsLogQueryBySubjectID = fmt.Sprintf("%s\nFROM %s\nWHERE subject_id = $1\n%s", contactsLogSelectClause, contactsLogTablename, orderClause)

type contactsLogClient struct {
	DBClient domain.DBAccessor
}

// ReadBySubjectID implements domain.ContactsLogAccessor.
// Return ContactsLog entry from table by ID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client contactsLogClient) ReadBySubjectID(id int64) ([]domain.ContactsLog, error) {
	contactsLog := []domain.ContactsLog{}

	err := client.DBClient.DB().Select(&contactsLog, contactsLogQueryBySubjectID, id)

	return contactsLog, err
}

func NewContactsLogClient(msc domain.DBAccessor) domain.ContactsLogAccessor {
	return contactsLogClient{
		DBClient: msc,
	}
}

func (client contactsLogClient) readByID(id int64) (domain.ContactsLog, error) {
	contactsLog := domain.ContactsLog{}

	err := client.DBClient.DB().Get(&contactsLog, contactsLogQueryByID, id)

	return contactsLog, err
}

func (client contactsLogClient) Update(id int64, contactsLog domain.ContactsLog, fields []string) (domain.ContactsLog, error) {
	emptyContactsLog := domain.ContactsLog{}
	oldContactsLog, err := client.readByID(id)
	if err != nil {
		return emptyContactsLog, fmt.Errorf("contactsLogClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		return oldContactsLog, err
	}

	tx := client.DBClient.DB().MustBegin()
	updateStmts, err := GenerateUpdateStatements(*tx, contactsLog, fields, map[string][]string{
		contactsLogTablename: {"id", "id"},
	})

	contactsLog.ID = id
	if err != nil {
		return emptyContactsLog, fmt.Errorf("contactsLogClient.Update GenerateInsertStatements error: %s", err)
	}

	for _, namedStmt := range updateStmts {
		if _, err := namedStmt.Exec(contactsLog); err != nil {
			if rollbackErr := tx.Rollback(); rollbackErr != nil {
				return emptyContactsLog, fmt.Errorf("contactsLogClient.Update executing UPDATE critical error!! FAILED ROLLBACK error: %s", rollbackErr)
			}
			return emptyContactsLog, fmt.Errorf("contactsLogClient.Update executing UPDATE error. SUCCESSFUL ROLLBACK error: %s", err)
		}
	}

	if commitErr := tx.Commit(); commitErr != nil {
		return emptyContactsLog, fmt.Errorf("UPDATE failure on contactsLog! Unable to complete transactions, error: %s", commitErr)
	}

	return client.readByID(id)
}

// Create implements domain.ContactsLogAccessor.
// Return ID of ContactsLog inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client contactsLogClient) Create(contactsLog domain.ContactsLog) (domain.ContactsLog, error) {
	emptyContactsLog := domain.ContactsLog{}

	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, contactsLog, map[string][][]string{
		contactsLogTablename: {{"id", "id"}},
	}, false)
	if err != nil {
		return emptyContactsLog, fmt.Errorf("contactsLogClient.Create: %s", err)
	}

	id := newIDMap[contactsLogTablename]

	return client.readByID(id)
}

// DeleteByID implements domain.ContactsLogAccessor.
// DeleteByID entry from ContactsLog table by ID.
// Return error if deletion is unsuccessful.
func (client contactsLogClient) DeleteByID(id int64) error {
	return client.DBClient.DeleteByID(id, contactsLogTablename)
}
