package db

import (
	"bytes"
	"database/sql"
	"encoding/json"
	"fmt"
	"slices"
	"strings"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/services"
)

const redcapRecordsTablename = `tbl_redcap_registry_records`

var redcapRecordsLatestModified = fmt.Sprintf(`
SELECT 
	MAX(r.last_modified) AS latest_modified 
FROM %s r 
`, redcapRecordsTablename)

var redcapRecordsQueryAllFromTables = fmt.Sprintf(`
SELECT DISTINCT
	Record.record_id,
    Record.subject_id,
    Record.last_modified,
    Recruitment.referral_source_combo,
	Recruitment.referral_comments,
    Referred1.subject_referred_status_combo AS status,
    Record.newsletter,
    Record.newsletter_email,
    Record.end_survey,
    Subject.first_name,
    Subject.last_name,
    Contact1.email_primary,
    Contact1.include_in_email_blasts AS consent_email,
    Contact1.phone_primary,
    Contact1.phone_primary_mobile,
	Contact1.agree_contact_for_scheduling_combo AS prefer_contact_participant,
    Record.consent_phone,
    Subject.veteran,
    Subject.hispanic,
	Subject.demographic_race,
    Subject.dob,
    Contact1.address_street1,
    Contact1.address_zip,
    Subject.demographic_study_partner,
    Contact2.first_name AS study_partner_fn,
    Contact2.middle_name AS study_partner_mn,
    Contact2.last_name AS study_partner_ln,
    Contact2.relationship_with_subject AS partner_relationship,
    Contact2.email_primary AS partner_email,
    Contact2.include_in_email_blasts AS consent_email_partner,
    Contact2.phone_primary AS partner_number,
    Contact2.phone_primary_mobile AS study_partner_phone_mobile,
	Contact2.agree_contact_for_scheduling_combo AS prefer_contact_partner,
    Record.consent_phone_partner,
    Medical.ms_famhxad,
	Visit.contact_memory_prob AS ms_dementia_decline_dx,
    Medical.adhx_comment,
    Subject.demographic_procedure_agree_consent_imaging_con AS metal_pacemaker,
	Subject.demographic_procedure_agree_consent_imaging_note AS metal_pacemaker_note,
    Medical.ms_stroke,
    Medical.ms_cancer,
    Medical.ms_diabetes_insulindep,
    Medical.ms_headtraum_wloss,
    Medical.ms_psychiatric_dx,
    Medical.ms_mci_dx,
	Medical.ms_dementia_dx,
	Visit.neuro_dx,
    Subject.demographic_procedure_agree_lumbar_puncture_con AS blood_thinner,
	Subject.demographic_procedure_agree_consent_lumbar_puncture_note AS blood_thinner_note,
    Referred2.subject_referred_status_combo AS participate_oos,
    Subject.demographic_procedure_agree_experimental_medication,
    Subject.demographic_procedure_agree_consent_imaging,
    Subject.demographic_procedure_agree_lumbar_puncture,
	Subject.demographic_procedure_agree_consent_pet_imaging,
    Subject.demographic_procedure_agree_consent_pet_imaging_con,
	Subject.demographic_procedure_agree_consent_pet_note,
    Subject.demographic_procedure_consent_autopsy,
    Record.shileymarcos_adrc_registry_questionnaire_complete
FROM 
	%s Record
	LEFT JOIN %s Subject ON Record.subject_id = Subject.id
	LEFT JOIN %s Recruitment ON Record.subject_id = Recruitment.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE contact_type = 'Subject') Contact1 ON Record.subject_id = Contact1.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE contact_type = 'Informant') Contact2 ON Record.subject_id = Contact2.subject_id
	LEFT JOIN %s Medical ON Record.subject_id = Medical.subject_id
	LEFT JOIN %s Visit ON Record.subject_id = Visit.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE protocol_id = 346) Referred1 ON Record.subject_id = Referred1.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE protocol_id = 55) Referred2 ON Record.subject_id = Referred2.subject_id
`, redcapRecordsTablename, subjectTablename, recruitmentInfoTablename, contactsTablename, contactsTablename, subjectScreenTableName, visitsTablename, subjectReferredTablename, subjectReferredTablename)

var redcapRecordsQueryFromTables = fmt.Sprintf(`
SELECT
	Subject.id AS subject_id,
    Recruitment.referral_source_combo,
	Recruitment.referral_comments,
    Referred1.subject_referred_status_combo AS status,
    Subject.first_name,
    Subject.last_name,
    Contact1.email_primary,
    Contact1.include_in_email_blasts AS consent_email,
    Contact1.phone_primary,
    Contact1.phone_primary_mobile,
	Contact1.agree_contact_for_scheduling_combo AS prefer_contact_participant,
    Subject.veteran,
    Subject.hispanic,
	Subject.demographic_race,
    Subject.dob,
    Contact1.address_street1,
    Contact1.address_zip,
    Subject.demographic_study_partner,
    Contact2.first_name AS study_partner_fn,
    Contact2.middle_name AS study_partner_mn,
    Contact2.last_name AS study_partner_ln,
    Contact2.relationship_with_subject AS partner_relationship,
    Contact2.email_primary AS partner_email,
    Contact2.include_in_email_blasts AS consent_email_partner,
    Contact2.phone_primary AS partner_number,
    Contact2.phone_primary_mobile AS study_partner_phone_mobile,
	Contact2.agree_contact_for_scheduling_combo AS prefer_contact_partner,
    Medical.ms_famhxad,
	Visit.contact_memory_prob AS ms_dementia_decline_dx,
    Medical.adhx_comment,
    Subject.demographic_procedure_agree_consent_imaging_con AS metal_pacemaker,
	Subject.demographic_procedure_agree_consent_imaging_note AS metal_pacemaker_note,
    Medical.ms_stroke,
    Medical.ms_cancer,
    Medical.ms_diabetes_insulindep,
    Medical.ms_headtraum_wloss,
    Medical.ms_psychiatric_dx,
    Medical.ms_mci_dx,
	Medical.ms_dementia_dx,
	Visit.neuro_dx,
    Subject.demographic_procedure_agree_lumbar_puncture_con AS blood_thinner,
	Subject.demographic_procedure_agree_consent_lumbar_puncture_note AS blood_thinner_note,
    Referred2.subject_referred_status_combo AS participate_oos,
    Subject.demographic_procedure_agree_experimental_medication,
    Subject.demographic_procedure_agree_consent_imaging,
    Subject.demographic_procedure_agree_lumbar_puncture,
	Subject.demographic_procedure_agree_consent_pet_imaging,
    Subject.demographic_procedure_agree_consent_pet_imaging_con,
	Subject.demographic_procedure_agree_consent_pet_note,
    Subject.demographic_procedure_consent_autopsy
FROM 
	%s Subject
	LEFT JOIN %s Recruitment ON Subject.id = Recruitment.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE contact_type = 'Subject') Contact1 ON Subject.id = Contact1.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE contact_type = 'Informant') Contact2 ON Subject.id = Contact2.subject_id
	LEFT JOIN %s Medical ON Subject.id = Medical.subject_id
	LEFT JOIN %s Visit ON Subject.id = Visit.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE protocol_id = 346) Referred1 ON Subject.id = Referred1.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE protocol_id = 55) Referred2 ON Subject.id = Referred2.subject_id
WHERE Subject.id = $1
LIMIT 1
`, subjectTablename, recruitmentInfoTablename, contactsTablename, contactsTablename, subjectScreenTableName, visitsTablename, subjectReferredTablename, subjectReferredTablename)

var recordMatchSubjectIdSelectClause = fmt.Sprintf(`
WITH subject AS (
	SELECT
		s.id AS subject_id
	FROM %s as s
	WHERE s.first_name = $1 AND
		s.last_name = $2 AND
		s.dob = $3 AND
		s.email_primary = $4
`, subjectTablename)

var recordMatchSubjectIdMNameQuery = fmt.Sprintf("%s\nAND s.middle_name = $5)\nSELECT\n COALESCE((SELECT DISTINCT subject_id FROM subject), 0) AS subject_id", recordMatchSubjectIdSelectClause)
var recordMatchSubjectIdNoMNameQuery = fmt.Sprintf("%s\n)\nSELECT\n COALESCE((SELECT DISTINCT subject_id FROM subject), 0) AS subject_id", recordMatchSubjectIdSelectClause)

type redcapRecordsClient struct {
	DBClient      domain.DBAccessor
	RedcapService *services.RedcapService
}

func NewRedcapRecordsClient(msc domain.DBAccessor, rs *services.RedcapService) domain.RedcapRecordsAccessor {
	return redcapRecordsClient{
		DBClient:      msc,
		RedcapService: rs,
	}
}

// get the most recent modified date of tbl_redcap_registry_records
func (client redcapRecordsClient) getLatestModified() (domain.NullString, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.getLatestModified")

	var latestModifiedDate domain.NullString

	err := client.DBClient.DB().Get(&latestModifiedDate, redcapRecordsLatestModified)

	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.DBClient.DB().Get()", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.getLatestModified")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.getLatestModified")

	return latestModifiedDate, err
}

// get all data from the db that corresponds to the registry form fields
func (client redcapRecordsClient) GetDBRecords() ([]domain.RedcapRecordsFromDb, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecords")

	dbRecords := []domain.RedcapRecordsFromDb{}

	err := client.DBClient.DB().Select(&dbRecords, redcapRecordsQueryAllFromTables)

	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.DBClient.DB().Select()", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecords")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecords")

	return dbRecords, err
}

// get data from the db that corresponds to the registry form fields given a subject_id
func (client redcapRecordsClient) GetDBRecord(subject_id int64) (domain.RedcapRecordsFromDb, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecord")

	dbRecord := domain.RedcapRecordsFromDb{}

	err := client.DBClient.DB().Get(&dbRecord, redcapRecordsQueryFromTables, subject_id)

	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.DBClient.DB().Get()", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecord")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecord")

	return dbRecord, err
}

// get subject id from db given the participant name and dob
func (client redcapRecordsClient) getSubjectId(identifier domain.RedcapIdentifier) (int64, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.getSubjectId")

	var SubjectId int64
	var recordMatchSubjectIdQuery string
	var args = []interface{}{identifier.FirstName.String, identifier.LastName.String, identifier.Dob.String, identifier.Email.String}

	if identifier.MiddleName.String == "" {
		recordMatchSubjectIdQuery = recordMatchSubjectIdNoMNameQuery
	} else {
		recordMatchSubjectIdQuery = recordMatchSubjectIdMNameQuery
		args = append(args, identifier.MiddleName.String)
	}

	err := client.DBClient.DB().Get(&SubjectId, recordMatchSubjectIdQuery, args...)

	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.DBClient.DB().Get()", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.getSubjectId")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.getSubjectId")

	return SubjectId, err
}

// returns the subject id corresponding to the identifiers
func (client redcapRecordsClient) extractSubjectId(identifier domain.RedcapIdentifier) (int64, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")

	subject_id, err := client.getSubjectId(identifier)
	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.getSubjectId()", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")

		return 0, fmt.Errorf("redcap get subject_id error: %s", err)
	}

	// Create new subject with fname, lname, and dob, if subject doesn't exist in db
	if subject_id == 0 {
		tx2 := client.DBClient.DB().MustBegin()

		newIDMap, err := ProcessMultiTableInsert(*tx2, identifier, map[string][][]string{
			subjectTablename: {{"id", "id"}},
		}, false)
		if err != nil {
			logger.DBLogger.Error("Error on ProcessMultiTableInsert, create subject error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")

			return 0, fmt.Errorf("redcap create subject error: %s", err)
		}

		subject_id = newIDMap[subjectTablename]
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")

	return subject_id, nil
}

func (client redcapRecordsClient) getRecordIds() ([]int64, error) {
	var recordIds []int64

	recordIdsQuery := fmt.Sprintf(`
		SELECT record_id
		FROM %s
	`, redcapRecordsTablename)

	err := client.DBClient.DB().Select(&recordIds, recordIdsQuery)

	return recordIds, err
}

// Parse "Yes"/"No" into boolean
func (client redcapRecordsClient) parseBool(val domain.NullString) domain.NullBool {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.parseBool")

	if val.String == "Yes" {
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.parseBool")
		return domain.NewNullBool(true)
	} else if val.String == "No" {
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.parseBool")
		return domain.NewNullBool(false)
	} else {
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.parseBool")
		return domain.NullBool{}
	}
}

// get missing record ids in db
func (client redcapRecordsClient) getMissingRecordIds(allIds []int64, dbIds []int64) []int64 {
	var missingIds []int64

	idMap := make(map[int64]struct{})
	for _, id := range dbIds {
		idMap[id] = struct{}{}
	}

	for _, id := range allIds {
		_, exists := idMap[id]
		if !exists {
			missingIds = append(missingIds, id)
		}
	}

	return missingIds
}

// process registry records data and insert them into db
func (client redcapRecordsClient) InsertRegistryRecords(redcapRecords []domain.RedcapRecords) ([]domain.RedcapRecordsFromDb, []int64, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRegistryRecords")

	oldRedcapRecords := []domain.RedcapRecordsFromDb{}
	emptySubjectIds := []int64{}
	subjectIds := []int64{}

	// Run insert query
	tx := client.DBClient.DB().MustBegin()

	for _, record := range redcapRecords {
		if record.Status.String == "No" {
			if record.NewsletterEmail.String == "" {
				continue
			}

			var onlyNewsletter = domain.RedcapNewsletter{
				RecordID:               record.RecordID,
				NewsletterEmail:        record.NewsletterEmail,
				Newsletter:             record.Newsletter,
				ShileyQuestionComplete: record.ShileyQuestionComplete,
				SubjectID:              0,
			}

			_, err := ProcessMultiTableInsertTxNoCommit(*tx, onlyNewsletter, map[string][][]string{
				redcapRecordsTablename: {{"record_id", "record_id"}},
			}, true)
			if err != nil {
				logger.DBLogger.Error("Error on ProcessMultiTableInsertTxNoCommit", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRegistryRecords")
				logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRegistryRecords")

				return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcapRecordsClient.Create: %s", err)
			}
			continue
		}

		// Extract First_Name, Last_Name, dob, to get matching subject id
		var participantIdentifier = domain.RedcapIdentifier{
			FirstName:  record.FirstName,
			MiddleName: record.MiddleName,
			LastName:   record.LastName,
			Dob:        record.Dob,
			Email:      record.Email,
		}

		subject_id, err := client.extractSubjectId(participantIdentifier)
		if err != nil {
			logger.DBLogger.Error("Error on redcapRecordsClient.extractSubjectId", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

			return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcapRecordsClient.ExtractSubjectId: %s", err)
		}

		subjectIds = append(subjectIds, subject_id)
		record.SubjectID = subject_id
		dbRecord, err := client.GetDBRecord(subject_id)
		if err != nil {
			if err == sql.ErrNoRows {
				logger.DBLogger.Error("SQL error, no rows", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

				dbRecord = domain.RedcapRecordsFromDb{}
			} else {
				logger.DBLogger.Error("Error on client.GetDBRecord(), redcap gets old records", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
				logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

				return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcap get old records error: %s", err)
			}
		}

		// Prepare visits table entry
		if record.AlzDecline.String != "" || record.ClinicalImpression.String != "" {
			var redcapVisits = domain.RedcapVisits{
				SubjectID:           record.SubjectID,
				Source:              domain.NewNullString("Self-report/interviewer impression"),
				VisitDate:           record.CompleteTime,
				SubjectiveComplaint: record.AlzDecline,
				ClinicalImpression:  record.ClinicalImpression,
			}

			if record.AlzDecline.String != "" {
				redcapVisits.SubjectiveComplaintDate = record.CompleteTime
			}

			if record.ClinicalImpression.String != "" {
				redcapVisits.ClinicalImpressionDate = record.CompleteTime
			}

			query := CreateInsertQuery(visitsTablename, redcapVisits)
			namedStmt, err := tx.PrepareNamed(query)
			if err != nil {
				logger.DBLogger.Error("Error on PrepareNamed, redcap prepare visits insert query", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
				logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

				return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcap prepare visits insert query error: %s", err)
			}

			if _, err := namedStmt.Exec(redcapVisits); err != nil {
				if rollbackErr := tx.Rollback(); rollbackErr != nil {
					logger.DBLogger.Error("Executing INSERT critical error!! FAILED ROLLBACK error", "error", rollbackErr.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
					logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecord")

					return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcapRecordsClient.InsertRecord executing INSERT critical error!! FAILED ROLLBACK error: %s", rollbackErr)
				}
				logger.DBLogger.Error("Executing INSERT error. SUCCESSFUL ROLLBACK error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
				logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecord")

				return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcapRecordsClient.InsertRecord executing INSERT error. SUCCESSFUL ROLLBACK error: %s", err)
			}
		}

		// Prepare informant info
		var informantInfoProcNotesStatus = domain.InformantProcNotesStatus{
			SubjectID:           record.SubjectID,
			ContactType:         "Informant",
			PartnerFirstName:    record.PartnerFirstName,
			PartnerMiddleName:   record.PartnerMiddleName,
			PartnerLastName:     record.PartnerLastName,
			PartnerRelationship: record.PartnerRelationship,
			PartnerEmail:        record.PartnerEmail,
			PartnerEmailConsent: client.parseBool(record.PartnerEmailConsent),
			PartnerNumber:       record.PartnerNumber,
			PartnerPhoneMobile:  client.parseBool(record.PartnerPhoneMobile),
			Pacemaker:           record.MetalPacemaker,
		}

		// Prepare Preferred person to contact
		if record.PrefPersContact2.String == "Checked" {
			informantInfoProcNotesStatus.PrefPersContact = domain.NewNullString("Yes")
		}

		// Prepare blood_thinner field
		if strings.Contains(record.BloodThinner.String, "Yes") {
			informantInfoProcNotesStatus.BloodThinner = domain.NewNullString("Yes")
		} else {
			informantInfoProcNotesStatus.BloodThinner = record.BloodThinner
		}

		// Prepare race field
		if record.Hispanic.String == "Yes" {
			if !slices.Contains(dbRecord.Race.Arr, "Hispanic or Latino") {
				informantInfoProcNotesStatus.Race = domain.NewNullStringArr(append(dbRecord.Race.Arr, "Hispanic or Latino"))
			}
		}

		// Prepare ParticipateOos status
		informantInfoProcNotesStatus.ProtocolID = domain.NewNullInt64(55)
		if (slices.Contains([]string{"Yes", "Maybe", ""}, record.ParticipateOos.String)) && (dbRecord.ParticipateOos.String == "" || dbRecord.ParticipateOos.String == "Participant DECLINED") {
			informantInfoProcNotesStatus.Status = domain.NewNullString("PENDING")
		} else if record.ParticipateOos.String == "No" {
			informantInfoProcNotesStatus.Status = domain.NewNullString("Participant DECLINED")
		}
		informantInfoProcNotesStatus.ReferralSource = record.ReferralSource

		// Prepare Informant's include_in_email_blasts (Blank unless study partner and partner_email provided)
		if slices.Contains([]string{"", "No", "Unknown"}, record.StudyPartner.String) || record.PartnerEmail.String == "" {
			informantInfoProcNotesStatus.PartnerEmailConsent = domain.NullBool{}
		}

		// Insert Informant contacts info and procedure notes into db
		_, err = ProcessMultiTableInsertTxNoCommit(*tx, informantInfoProcNotesStatus, map[string][][]string{
			contactsTablename:        {{"subject_id", "subject_id"}, {"contact_type", "contact_type"}},
			subjectTablename:         {{"id", "subject_id"}},
			subjectReferredTablename: {{"subject_id", "subject_id"}, {"protocol_id", "protocol_id"}},
		}, true)
		if err != nil {
			logger.DBLogger.Error("Error on ProcessMultiTableInsertTxNoCommit, error inserting informant info", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

			return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcapRecordsClient.Create informant info: %s", err)
		}

		// Prepare Subject contacts info and status
		var SubjectInfoStatus = domain.SubjectContactsStatus{
			SubjectID:      record.SubjectID,
			ContactType:    "Subject",
			FirstName:      record.FirstName,
			LastName:       record.LastName,
			Email:          record.Email,
			EmailConsent:   client.parseBool(record.EmailConsent),
			PhoneNumber:    record.PhoneNumber,
			PhoneMobile:    client.parseBool(record.PhoneMobile),
			MailingAddress: record.MailingAddress,
			Zip:            record.Zip,
		}

		// Prepare Preferred person to contact
		if record.PrefPersContact1.String == "Checked" {
			SubjectInfoStatus.PrefPersContact = domain.NewNullString("Yes")
		}

		// Prepare status
		SubjectInfoStatus.ProtocolID = 346
		if record.Status.String == "Yes" {
			SubjectInfoStatus.Status = domain.NewNullString("ENROLLED/CONSENTED")
		} else if record.Status.String == "No" {
			SubjectInfoStatus.Status = domain.NewNullString("Participant DECLINED")
		}
		SubjectInfoStatus.ReferralSource = record.ReferralSource

		// Insert Subject contacts info and status into db
		_, err = ProcessMultiTableInsertTxNoCommit(*tx, SubjectInfoStatus, map[string][][]string{
			contactsTablename:        {{"subject_id", "subject_id"}, {"contact_type", "contact_type"}},
			subjectReferredTablename: {{"subject_id", "subject_id"}, {"protocol_id", "protocol_id"}},
		}, true)
		if err != nil {
			logger.DBLogger.Error("Error on ProcessMultiTableInsertTxNoCommit, error inserting participant info", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

			return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcapRecordsClient.Create participant info: %s", err)
		}

		// Prepare referral_source_combo value
		if record.ReferralSource.String == "Other (specify)" {
			record.ReferralComment = domain.NewNullString(record.ReferralSourceOther.String + "; " + dbRecord.ReferralComment.String)
		}

		// If referral_source_combo is NOT the family value, set referral_is_nonprof_combo to NO
		if record.ReferralSource.String != "Friend or Family Member" {
			record.ReferralSourceNonProf = domain.NewNullString("No")
		}

		// Insert record into redcap table
		table, err := ProcessMultiTableInsertTxNoCommit(*tx, record, map[string][][]string{
			redcapRecordsTablename:   {{"record_id", "record_id"}},
			subjectTablename:         {{"id", "subject_id"}},
			subjectScreenTableName:   {{"subject_id", "subject_id"}},
			recruitmentInfoTablename: {{"subject_id", "subject_id"}},
		}, true)
		if err != nil {
			logger.DBLogger.Error("Error on ProcessMultiTableInsertTxNoCommit, error inserting record", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

			fmt.Println(table)
			return oldRedcapRecords, emptySubjectIds, fmt.Errorf("redcapRecordsClient.Create: %s", err)
		}
	}

	if err := tx.Commit(); err != nil {
		logger.DBLogger.Error("Error on tx.Commit, MultiTable COMMIT error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

		return oldRedcapRecords, emptySubjectIds, fmt.Errorf("MultiTable COMMIT error: %s", err)
	}

	res, err := client.GetDBRecords()

	if err != nil {
		logger.DBLogger.Error("Error on tx.redcapRecordsClient.GetDBRecords", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

	return res, subjectIds, err
}

// retrieve records data from redcap then ingest
func (client redcapRecordsClient) IngestRecords() ([]domain.RedcapRecordsFromDb, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

	redcapRecords := []domain.RedcapRecords{}
	emptyRedcapRecords := []domain.RedcapRecordsFromDb{}

	// Get the latest modified date
	latest_modified, err := client.getLatestModified()
	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.getLatestModified(), get latest modified date error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap get latest modified date error: %s", err)
	}

	// Get the response body from the POST request to Redcap registry project
	body, err := client.RedcapService.RedcapGetRecords(latest_modified.String)
	if err != nil {
		logger.DBLogger.Error("Error on services.RedcapGetRecords, redcap POST error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap POST error: %s", err)
	}

	// Unmarshal body into an array of RedcapRecords
	d := json.NewDecoder(bytes.NewReader(body))
	//d.DisallowUnknownFields()

	if parseErr := d.Decode(&redcapRecords); parseErr != nil {
		logger.DBLogger.Error("Error on json.Decoder.Decode, redcap records body decode error -- redcapRecords", "error", parseErr.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap records body decode error: %s", parseErr)
	}

	// insert registry records and retrieve the subject ids
	_, _, err = client.InsertRegistryRecords(redcapRecords)
	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.InsertRecords, redcap insert records error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap insert records error: %s", err)
	}

	// Get the record ids of all completed surveys from registry project
	body, err = client.RedcapService.RedcapGetRecordIds()
	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.RedcapService.RedcapGetRecordIds, redcap get record ids error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap get record ids error: %s", err)
	}

	var allRecordIds []int64
	var dbRecordIds []int64

	err = json.Unmarshal(body, &allRecordIds)
	if err != nil {
		logger.DBLogger.Error("Error on json.Unmarshal, redcap unmarshal record ids error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap unmarshal record ids error: %s", err)
	}

	dbRecordIds, err = client.getRecordIds()
	if err != nil {
		logger.DBLogger.Error("Error on redcapRecordsClient.getRecordIds, redcap get record ids from db error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap get record ids from db error: %s", err)
	}

	// Compare all completed records' ids with the record ids in db and get the missing record ids
	missingRegistryRecordIds := client.getMissingRecordIds(allRecordIds, dbRecordIds)

	if len(missingRegistryRecordIds) > 0 {
		// below are for ingesting the missing records

		// fetch the missing records
		body, err = client.RedcapService.RedcapGetRecordsByIds(missingRegistryRecordIds)
		if err != nil {
			logger.DBLogger.Error("Error on redcapRecordsClient.RedcapService.RedcapGetRecordsByIds, redcap get missing records error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

			return emptyRedcapRecords, fmt.Errorf("redcap get missing records error: %s", err)
		}

		// Unmarshal body into an array of RedcapRecords
		d = json.NewDecoder(bytes.NewReader(body))

		if parseErr := d.Decode(&redcapRecords); parseErr != nil {
			logger.DBLogger.Error("Error on json.Decoder.Decode, redcap records body decode error -- redcapRecords", "error", parseErr.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

			return emptyRedcapRecords, fmt.Errorf("redcap records body decode error: %s", parseErr)
		}

		// insert registry records and retrieve the subject ids
		_, _, err = client.InsertRegistryRecords(redcapRecords)
		if err != nil {
			logger.DBLogger.Error("Error on redcapRecordsClient.InsertRegistryRecords, redcap insert records error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

			return emptyRedcapRecords, fmt.Errorf("redcap insert records error: %s", err)
		}
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

	return client.GetDBRecords()
}
