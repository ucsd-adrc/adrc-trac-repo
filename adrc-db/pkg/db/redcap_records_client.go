package db

import (
	"bytes"
	"database/sql"
	"encoding/json"
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/services"
)

const redcapRecordsTablename = `tbl_redcap_registry_records`

var redcapRecordsQueryAll = fmt.Sprintf("SELECT * FROM %s\n%s", redcapRecordsTablename, orderClause)
var redcapRecordsLatestModified = fmt.Sprintf("SELECT MAX(last_modified) AS latest_modified FROM %s", redcapRecordsTablename)
var redcapRecordsQueryAllFromTables = fmt.Sprintf(`
SELECT
	Record.record_id,
    Record.subject_id,
    Record.last_modified,
    Recruitment.referral_source_combo,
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
    Medical.ms_dementia_dx,
    Medical.ms_dementia_dx_memo,
    Subject.procedure_agree_consent_imaging_con AS metal_pacemaker,
	Subject.procedure_agree_consent_imaging_note AS metal_pacemaker_note,
    Medical.ms_stroke,
    Medical.ms_cancer,
    Medical.ms_diabetes_insulindep,
    Medical.ms_headtraum_wloss,
    Medical.ms_psychiatric_dx,
    Medical.ms_mci_dx,
    Subject.procedure_agree_lumbar_puncture_con AS blood_thinner,
	Subject.procedure_agree_consent_lumbar_puncture_note AS blood_thinner_note,
    Referred2.subject_referred_status_combo AS participate_oos,
    Subject.demographic_procedure_agree_experimental_medication,
    Subject.procedure_agree_consent_imaging_con,
    Subject.procedure_agree_lumbar_puncture_con,
    Subject.procedure_agree_consent_pet_imaging_con,
    Subject.demographic_procedure_consent_autopsy,
    Record.shileymarcos_adrc_registry_questionnaire_complete
FROM 
	%s Record
	LEFT JOIN %s Subject ON Record.subject_id = Subject.id
	LEFT JOIN %s Recruitment ON Record.subject_id = Recruitment.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE contact_type = 'Subject') Contact1 ON Record.subject_id = Contact1.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE contact_type = 'Informant') Contact2 ON Record.subject_id = Contact2.subject_id
	LEFT JOIN %s Medical ON Record.subject_id = Medical.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE protocol_id = 346) Referred1 ON Record.subject_id = Referred1.subject_id
	LEFT JOIN (SELECT * FROM %s WHERE protocol_id = 55) Referred2 ON Record.subject_id = Referred2.subject_id
`, redcapRecordsTablename, subjectTablename, recruitmentInfoTablename, contactsTablename, contactsTablename, subjectScreenTableName, subjectReferredTablename, subjectReferredTablename)

var redcapRecordsQueryFromTables = fmt.Sprintf("%s\nWHERE Record.subject_id = $1\nORDER BY Record.record_id\nLIMIT 1", redcapRecordsQueryAllFromTables)

type redcapRecordsClient struct {
	DBClient domain.DBAccessor
}

func NewRedcapRecordsClient(msc domain.DBAccessor) domain.RedcapRecordsAccessor {
	return redcapRecordsClient{
		DBClient: msc,
	}
}

func (client redcapRecordsClient) GetRecords() ([]domain.RedcapRecords, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetRecords")

	redcapRecords := []domain.RedcapRecords{}

	err := client.DBClient.DB().Select(&redcapRecords, redcapRecordsQueryAll)

	if err != nil {
		logger.DBLogger.Error("Error w/ redcapRecordsClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&redcapRecords", &redcapRecords,
			"redcapRecordsQueryAll", redcapRecordsQueryAll), "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetRecords")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetRecords")

	return redcapRecords, err
}

func (client redcapRecordsClient) getLatestModified() (domain.NullString, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.getLatestModified")

	var latestModifiedDate domain.NullString

	err := client.DBClient.DB().Get(&latestModifiedDate, redcapRecordsLatestModified)

	if err != nil {
		logger.DBLogger.Error("Error w/ redcapRecordsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&latestModifiedDate", &latestModifiedDate,
			"redcapRecordsLatestModified", redcapRecordsLatestModified), "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.getLatestModified")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.getLatestModified")

	return latestModifiedDate, err
}

func (client redcapRecordsClient) GetDBRecords() ([]domain.RedcapRecordsFromDb, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecords")

	dbRecords := []domain.RedcapRecordsFromDb{}

	err := client.DBClient.DB().Select(&dbRecords, redcapRecordsQueryAllFromTables)

	if err != nil {
		logger.DBLogger.Error("Error w/ redcapRecordsClient.DBClient.DB().Select()", slog.Group(
			"params",
			"&dbRecords", &dbRecords,
			"redcapRecordsQueryAllFromTables", redcapRecordsQueryAllFromTables), "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecords")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecords")

	return dbRecords, err
}

func (client redcapRecordsClient) GetDBRecord(subject_id int64) (domain.RedcapRecordsFromDb, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecord")

	dbRecord := domain.RedcapRecordsFromDb{}

	err := client.DBClient.DB().Get(&dbRecord, redcapRecordsQueryFromTables, subject_id)

	if err != nil {
		logger.DBLogger.Error("Error w/ redcapRecordsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&dbRecord", &dbRecord,
			"redcapRecordsQueryFromTables", redcapRecordsQueryFromTables,
			"subject_id", subject_id), "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecord")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.GetDBRecord")

	return dbRecord, err
}

func (client redcapRecordsClient) getSubjectId(fname string, mname string, lname string, dob string) (int64, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.getSubjectId")

	var SubjectId int64
	var recordMatchSubjectIdQuery string

	if dob == "" {
		recordMatchSubjectIdQuery = fmt.Sprintf(`
		WITH subject AS (
			SELECT
				s.id AS subject_id
			FROM %s as s
			WHERE s.first_name = '%s' AND
				s.middle_name = '%s' AND
				s.last_name = '%s'
		)
		SELECT
			COALESCE((SELECT DISTINCT subject_id FROM subject), 0) AS subject_id
		`, subjectTablename, fname, mname, lname)
	} else {
		recordMatchSubjectIdQuery = fmt.Sprintf(`
		WITH subject AS (
			SELECT
				s.id AS subject_id
			FROM %s as s
			WHERE s.first_name = '%s' AND
				s.middle_name = '%s' AND
				s.last_name = '%s' AND
				s.dob = '%s'
		)
		SELECT
			COALESCE((SELECT DISTINCT subject_id FROM subject), 0) AS subject_id
		`, subjectTablename, fname, mname, lname, dob)
	}

	err := client.DBClient.DB().Get(&SubjectId, recordMatchSubjectIdQuery)

	if err != nil {
		logger.DBLogger.Error("Error w/ redcapRecordsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"&SubjectId", &SubjectId,
			"recordMatchSubjectIdQuery", recordMatchSubjectIdQuery), "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.getSubjectId")
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.getSubjectId")

	return SubjectId, err
}

func (client redcapRecordsClient) extractSubjectId(identifier domain.RedcapIdentifier) (int64, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")

	if identifier.Dob.String == "" {
		identifier.Dob = domain.NullString{}
	}

	subject_id, err := client.getSubjectId(identifier.FirstName.String, identifier.MiddleName.String, identifier.LastName.String, identifier.Dob.String)
	if err != nil {
		// TODO: Ask if okay to expose firstname string, middle name string etc in logging?
		logger.DBLogger.Error("Error w/ redcapRecordsClient.getSubjectId(), get subject_id error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")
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
			logger.DBLogger.Error("Error w/ ProcessMultiTableInsert, create subject error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")

			return 0, fmt.Errorf("redcap create subject error: %s", err)
		}

		subject_id = newIDMap[subjectTablename]
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.extractSubjectId")

	return subject_id, nil
}

func (client redcapRecordsClient) parseBool(val domain.NullString) domain.NullBool {
	if val.String == "Yes" {
		return domain.NewNullBool(true)
	} else if val.String == "No" {
		return domain.NewNullBool(false)
	} else {
		return domain.NullBool{}
	}
}

func (client redcapRecordsClient) InsertRecords(redcapRecords []domain.RedcapRecords) ([]domain.RedcapRecordsFromDb, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

	oldRedcapRecords := []domain.RedcapRecordsFromDb{}

	// Run insert query
	tx := client.DBClient.DB().MustBegin()

	for _, record := range redcapRecords {
		// Extract First_Name, Last_Name, dob, to get matching subject id
		var participantIdentifier = domain.RedcapIdentifier{
			FirstName:  record.FirstName,
			MiddleName: domain.NewNullString(""),
			LastName:   record.LastName,
			Dob:        record.Dob,
		}

		subject_id, err := client.extractSubjectId(participantIdentifier)
		if err != nil {
			// TODO: Ask if allowed to expose participantIdentifier in logging
			logger.DBLogger.Error("Error w/ redcapRecordsClient.ExtractSubjectId", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

			return oldRedcapRecords, fmt.Errorf("redcapRecordsClient.ExtractSubjectId: %s", err)
		}

		record.SubjectID = subject_id
		dbRecord, err := client.GetDBRecord(subject_id)
		if err != nil {
			if err == sql.ErrNoRows {
				logger.DBLogger.Error("SQL error, no rows", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

				dbRecord = domain.RedcapRecordsFromDb{}
			} else {
				// TODO: Check if allowed to expose subject_id
				logger.DBLogger.Error("Error w/ client.GetDBRecord(), redcap gets old records", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
				logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

				return oldRedcapRecords, fmt.Errorf("redcap get old records error: %s", err)
			}
		}

		// Prepare informant info
		var informantInfoProcNotes = domain.InformantProcNotesStatus{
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
		}

		// Prepare Preferred person to contact
		if record.PrefPersContact2.String == "Checked" {
			informantInfoProcNotes.PrefPersContact = domain.NewNullString("Yes")
		}

		// Prepare procedure notes
		if record.MetalPacemaker.String == "Yes" {
			informantInfoProcNotes.ImagingCon = domain.NewNullString("Yes")
			record.MriScan = domain.NewNullString("Yes")
			informantInfoProcNotes.ImagingNote = domain.NewNullString(fmt.Sprintf("pacemaker; %s", dbRecord.MetalPacemakerNote.String))
		}
		if record.BloodThinner.String == "Yes" {
			informantInfoProcNotes.LPCon = domain.NewNullString("Yes")
			record.LumbarPuncture = domain.NewNullString("Yes")
			informantInfoProcNotes.LPNote = domain.NewNullString(fmt.Sprintf("blood thinner; %s", dbRecord.BloodThinnerNote.String))
		}

		// Prepare ParticipateOos status
		informantInfoProcNotes.ProtocolID = 55
		if record.ParticipateOos.String == "Yes" && (dbRecord.Status.String == "" || dbRecord.Status.String == "Participant DECLINED") {
			informantInfoProcNotes.Status = domain.NewNullString("Pending")
		}

		// Insert Informant contacts info and procedure notes into db
		_, err = ProcessMultiTableInsertTxNoCommit(*tx, informantInfoProcNotes, map[string][][]string{
			contactsTablename:        {{"subject_id", "subject_id"}, {"contact_type", "contact_type"}},
			subjectTablename:         {{"id", "subject_id"}},
			subjectReferredTablename: {{"subject_id", "subject_id"}, {"protocol_id", "protocol_id"}},
		}, true)
		if err != nil {
			logger.DBLogger.Error("Error w/ ProcessMultiTableInsertTxNoCommit, error inserting informant info", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

			return oldRedcapRecords, fmt.Errorf("redcapRecordsClient.Create informant info: %s", err)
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

		// Insert Subject contacts info and status into db
		_, err = ProcessMultiTableInsertTxNoCommit(*tx, SubjectInfoStatus, map[string][][]string{
			contactsTablename:        {{"subject_id", "subject_id"}, {"contact_type", "contact_type"}},
			subjectReferredTablename: {{"subject_id", "subject_id"}, {"protocol_id", "protocol_id"}},
		}, true)
		if err != nil {
			logger.DBLogger.Error("Error w/ ProcessMultiTableInsertTxNoCommit, error inserting participant info", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

			return oldRedcapRecords, fmt.Errorf("redcapRecordsClient.Create participant info: %s", err)
		}

		// Prepare referral_source_combo value
		if record.ReferralSource.String == "Other (specify)" {
			record.ReferralSource = domain.NewNullString(fmt.Sprintf("OTHER - %s", record.ReferralSourceOther.String))
		}

		// Insert record into redcap table
		table, err := ProcessMultiTableInsertTxNoCommit(*tx, record, map[string][][]string{
			redcapRecordsTablename:   {{"record_id", "record_id"}},
			subjectTablename:         {{"id", "subject_id"}},
			subjectScreenTableName:   {{"subject_id", "subject_id"}},
			recruitmentInfoTablename: {{"subject_id", "subject_id"}},
		}, true)
		if err != nil {
			logger.DBLogger.Error("Error w/ ProcessMultiTableInsertTxNoCommit, error inserting record", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
			logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

			fmt.Println(table)
			return oldRedcapRecords, fmt.Errorf("redcapRecordsClient.Create: %s", err)
		}
	}

	if err := tx.Commit(); err != nil {
		logger.DBLogger.Error("MultiTable COMMIT error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

		return oldRedcapRecords, fmt.Errorf("MultiTable COMMIT error: %s", err)
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.InsertRecords")

	return client.GetDBRecords()
}

func (client redcapRecordsClient) IngestRecords() ([]domain.RedcapRecordsFromDb, error) {
	logger.DBLogger.Info("Start", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

	redcapRecords := []domain.RedcapRecords{}
	emptyRedcapRecords := []domain.RedcapRecordsFromDb{}

	// Get the latest modified date
	latest_modified, err := client.getLatestModified()
	if err != nil {
		logger.DBLogger.Error("Error w/ redcapRecordsClient.getLatestModified(), get latest modified date error", "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap get latest modified date error: %s", err)
	}

	// Get the response body from the POST request to Redcap
	body, err := services.RedcapGetRecords(latest_modified.String)
	if err != nil {
		logger.DBLogger.Error("Error w/ services.RedcapGetRecords, redcap POST error", slog.Group(
			"params",
			"latest_modified.String", latest_modified.String), "error", err.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap POST error: %s", err)
	}

	// Unmarshal body into an array of redcapRecords
	d := json.NewDecoder(bytes.NewReader(body))
	//d.DisallowUnknownFields()

	if parseErr := d.Decode(&redcapRecords); parseErr != nil {
		logger.DBLogger.Error("Error w/ json.Decoder.Decode, redcap records body decode error", "error", parseErr.Error(), "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")
		logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

		return emptyRedcapRecords, fmt.Errorf("redcap records body decode error: %s", parseErr)
	}

	logger.DBLogger.Info("Done", "service", "redcapRecordsClient", "function", "redcapRecordsClient.IngestRecords")

	return client.InsertRecords(redcapRecords)
}
