package db

import (
	"fmt"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const contactsTablename = `tbl_subject_contacts`
const contactsSelectClause = `
SELECT
	id                                  serial
	primary key,
	create_date  timestamp with time zone default CURRENT_TIMESTAMP,
	create_by    varchar(255)             default ''::character varying,
	contact_type                        varchar(255),
	relationship_with_subject           varchar(255),
	live_with_subject                   boolean,
	mailing_address                     integer,
	contact_for_scheduling              integer,
	autopsy_contact                     boolean default false,
	first_name                          varchar(255),
	middle_name                         varchar(255),
	last_name                           varchar(255),
	salutation                          varchar(255),
	salutation_2                        varchar(255),
	include_in_email_blasts             varchar(255) default 'No',
	address_street1                     varchar(255),
	address_street2                     varchar(255),
	address_city                        varchar(255),
	address_state                       varchar(255),
	address_zip                         varchar(255),
	email_primary                       varchar(255),
	email_secondary                     varchar(255),
	tel_home                            varchar(255),
	tel_work                            varchar(255),
	tel_mobile                          varchar(255),
	tel_other                           varchar(255),
	preferred_phone                     varchar(255),
	comment                             varchar(255)
`

var contactsQueryByID = fmt.Sprintf("%s\nFROM %s\nWHERE id = ?\n%s", contactsSelectClause, contactsTablename, orderClause)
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
func (client contactsClient) ReadByID(id int64) ([]domain.Contacts, error) {
	contacts := []domain.Contacts{}

	err := client.DBClient.DB().Select(&contacts, contactsQueryByID, id)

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
