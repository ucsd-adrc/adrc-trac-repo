package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const subjectReferredTablename = `tbl_subject_referred`

var subjectReferredQuerySelectClause = fmt.Sprintf(`
SELECT
	A.id,
	A.create_date,
	A.create_by,
	C.initial_contact_date              AS initial_contact_date,
	A.subject_id                        AS subject_id,
  A.protocol_id                     	AS protocol_id,
	B.adrc_long_id                      AS adrc_long_id,
	A.protocol_key                      AS protocol_key,
	B.hispanic                          AS hispanic,
	B.demographic_language_1            AS demographic_language_1,
	B.first_name                        AS first_name,
	B.last_name                         AS last_name,
	B.last_dx                           AS last_dx,
	D.contact_dx                        AS contact_dx,
	A.subject_referred_status_combo     AS subject_referred_status_combo,
	A.subject_referred_status_date      AS subject_referred_status_date,
	A.subject_referred_status_reason    AS subject_referred_status_reason,
	A.subject_referred_status_comment   AS subject_referred_status_comment,
	A.referral_source_combo             AS referral_source_combo,
	A.consent_date,
	(CASE 
		WHEN EXTRACT(YEAR FROM AGE(CURRENT_DATE, A.subject_referred_status_date)) * 12 
			+ EXTRACT(MONTH FROM AGE(CURRENT_DATE, A.subject_referred_status_date))	>= 6 
			AND A.subject_referred_status_combo = 'PENDING'
		THEN FALSE
		ELSE TRUE
	END)																AS valid,
	C.referring_clinician_name          AS referring_clinician_name
FROM        %s as A
LEFT JOIN   %s as B ON A.subject_id = B.id
LEFT JOIN   %s as C ON C.subject_id = B.id
LEFT JOIN   %s as D ON D.subject_id = B.id
`, subjectReferredTablename, subjectTablename, recruitmentInfoTablename, subjectScreenTableName)

var subjectReferredQueryByProtocolID = fmt.Sprintf(`
%s
WHERE       protocol_id = $1
ORDER BY    B.adrc_long_id
`, subjectReferredQuerySelectClause)

var subjectReferredQueryByID = fmt.Sprintf(`
%s
WHERE       A.id = $1
ORDER BY    B.adrc_long_id
`, subjectReferredQuerySelectClause)

var subjectReferredQueryBySubjectID = fmt.Sprintf(`
SELECT
	A.id,
	A.create_date,
	A.create_by,
	A.subject_id                                    						AS subject_id,
	COALESCE(A.protocol_id, 0)                      						AS protocol_id,
	A.subject_referred_status_date                  						AS subject_referred_status_date,
	COALESCE(A.subject_referred_status_combo, '')   						AS subject_referred_status_combo,
	COALESCE(A.subject_referred_status_reason, '')  						AS subject_referred_status_reason,
	COALESCE(A.subject_referred_status_comment, '') 						AS subject_referred_status_comment,
	COALESCE(A.protocol_key, '')																AS protocol_key,
	COALESCE(A.referral_source_combo, '')           						AS referral_source_combo,
	A.consent_date,
	(CASE 
		WHEN EXTRACT(YEAR FROM AGE(CURRENT_DATE, A.subject_referred_status_date)) * 12 
			+ EXTRACT(MONTH FROM AGE(CURRENT_DATE, A.subject_referred_status_date))	>= 6 
			AND A.subject_referred_status_combo = 'PENDING'
		THEN FALSE
		ELSE TRUE
	END)																												AS valid,			
	B.adrc_long_id                         											AS adrc_long_id,
	B.first_name                        												AS first_name,
	B.last_name                         												AS last_name
FROM        %s as A
LEFT JOIN   %s as B ON A.subject_id = B.id
WHERE       A.subject_id = $1
ORDER BY    A.protocol_id
`, subjectReferredTablename, subjectTablename)

type subjectReferredClient struct {
	DBClient domain.DBAccessor
}

// ReadByProtocolID implements domain.SubjectReferredAccessor.
// Return range of SubjectReferred entry from table associated with given protocol ID.
// Return result as either as an array (empty if no associated SubjectReferred entries).
// Return error if query is unsuccessful.
func (client subjectReferredClient) ReadByProtocolID(protocolId int) ([]domain.SubjectReferred, error) {
	logger.DBLogger.Info("Start", "service", "subjectReferredClient", "function", "subjectReferredClient.ReadByProtocolID")

	subjectReferreds := []domain.SubjectReferred{}

	err := client.DBClient.DB().Select(&subjectReferreds, subjectReferredQueryByProtocolID, protocolId)

	if err != nil {
		logger.DBLogger.Error("Error on subjectReferredClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectReferreds", &subjectReferreds,
			"subjectReferredQueryByProtocolID", subjectReferredQueryByProtocolID,
			"protocolId", protocolId), "error", err.Error(), "service", "subjectReferredClient", "function", "subjectReferredClient.ReadByProtocolID")
	}

	logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.ReadByProtocolID")

	return subjectReferreds, err
}

// ReadBySubjectID implements domain.SubjectReferredAccessor.
// Return range of SubjectReferred entry from table associated with given subject ID.
// Return result as either as an array (empty if no associated SubjectReferred entries).
// Return error if query is unsuccessful.
func (client subjectReferredClient) ReadBySubjectID(subjectId int) ([]domain.SubjectReferred, error) {
	logger.DBLogger.Info("Start", "service", "subjectReferredClient", "function", "subjectReferredClient.ReadBySubjectID")

	subjectReferreds := []domain.SubjectReferred{}

	err := client.DBClient.DB().Select(&subjectReferreds, subjectReferredQueryBySubjectID, subjectId)

	if err != nil {
		logger.DBLogger.Error("Error on subjectReferredClient.DBClient.DB().Select()", slog.Group(
			"params",
			"subjectReferreds", &subjectReferreds,
			"subjectReferredQueryBySubjectID", subjectReferredQueryBySubjectID,
			"subjectId", subjectId), "error", err.Error(), "service", "subjectReferredClient", "function", "subjectReferredClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.ReadBySubjectID")

	return subjectReferreds, err
}

func NewSubjectReferredClient(msc domain.DBAccessor) domain.SubjectReferredAccessor {
	return subjectReferredClient{
		DBClient: msc,
	}
}

func (client subjectReferredClient) readByID(id int64) (domain.SubjectReferred, error) {
	logger.DBLogger.Info("Start", "service", "subjectReferredClient", "function", "subjectReferredClient.readByID")

	subjectReferred := domain.SubjectReferred{}

	err := client.DBClient.DB().Get(&subjectReferred, subjectReferredQueryByID, id)

	if err != nil {
		logger.DBLogger.Error("Error on subjectReferredClient.DBClient.DB().Get()", slog.Group(
			"params",
			"subjectReferred", &subjectReferred,
			"subjectReferredQueryByID", subjectReferredQueryByID,
			"id", id), "error", err.Error(), "service", "subjectReferredClient", "function", "subjectReferredClient.readByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.readByID")

	return subjectReferred, err
}

func (client subjectReferredClient) Update(id int64, subjectReferred domain.SubjectReferred, fields []string) (domain.SubjectReferred, error) {
	logger.DBLogger.Info("Start", "service", "subjectReferredClient", "function", "subjectReferredClient.Update")

	emptySubjectReferred := domain.SubjectReferred{}
	oldSubjectReferred, err := client.readByID(id)
	if err != nil {
		logger.DBLogger.Error(fmt.Sprintf("Error on subjectReferredClient.readByID(), Issue looking up by id [%d] ", id), slog.Group(
			"params",
			"id", id), "error", err.Error(), "service", "subjectReferredClient", "function", "subjectReferredClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.Update")

		return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.Update")

		return oldSubjectReferred, err
	}

	tx := client.DBClient.DB().MustBegin()

	subjectReferred.ID = id
	subjectReferred.SubjectID = oldSubjectReferred.SubjectID

	_, err = ProcessMultiTableInsert(*tx, subjectReferred, map[string][][]string{
		subjectReferredTablename: {{"id", "id"}},
		subjectTablename:         {{"id", "subject_id"}},
		recruitmentInfoTablename: {{"subject_id", "subject_id"}},
		subjectScreenTableName:   {{"subject_id", "subject_id"}},
		protocolTablename:        {{"id", "protocol_id"}},
	}, true)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "subjectReferredClient", "function", "subjectReferredClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.Update")

		return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Update: %s", err)
	}

	logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.Update")

	return client.readByID(id)
}

// Create implements domain.subjectReferredAccessor.
// Return ID of subjectReferred inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client subjectReferredClient) Create(subjectReferred domain.SubjectReferred) (domain.SubjectReferred, error) {
	logger.DBLogger.Info("Start", "service", "subjectReferredClient", "function", "subjectReferredClient.Create")

	emptySubjectReferred := domain.SubjectReferred{}

	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, subjectReferred, map[string][][]string{
		subjectReferredTablename: {{"id", "id"}},
		subjectTablename:         {{"id", "subject_id"}},
		recruitmentInfoTablename: {{"subject_id", "subject_id"}},
		subjectScreenTableName:   {{"subject_id", "subject_id"}},
		protocolTablename:        {{"id", "protocol_id"}},
	}, false)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "subjectReferredClient", "function", "subjectReferredClient.Create")
		logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.Create")

		return emptySubjectReferred, fmt.Errorf("subjectReferredClient.Create: %s", err)
	}

	id := newIDMap[subjectReferredTablename]

	logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.Create")

	return client.readByID(id)
}

// Need to test
// DeleteByID implements domain.SubjectReferredAccessor.
// DeleteByID entry from SubjectReferred table by ID.
// Return error if deletion is unsuccessful.
func (client subjectReferredClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "subjectReferredClient", "function", "subjectReferredClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, subjectReferredTablename)

	if err != nil {
		logger.DBLogger.Error("Error on subjectReferredClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"subjectReferredTablename", subjectReferredTablename), "error", err.Error(), "service", "subjectReferredClient", "function", "subjectReferredClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectReferredClient", "function", "subjectReferredClient.DeleteByID")

	return err
}
