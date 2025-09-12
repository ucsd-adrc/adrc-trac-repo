package db

import (
	"fmt"
	"log/slog"
	"reflect"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

var subjectRegistryQueryBySubjectID = fmt.Sprintf(`
SELECT
	A.id AS subject_id,
    B.exclude_all_protocols,
    B.exclude_all_date,
    B.exclude_all_reason,
	A.naccid,
	A.guid,
	A.ucsd_mrn,
	A.uds_redcapid,
	C.subject_referred_status_combo,
	C.enrollment_date,
	C.subject_referred_status_date,
	A.demographic_study_partner,
	A.informant,
	A.demographic_consent_caregiver,
	A.demographic_agree_consent_surrogate_signed,
	A.surrogate_date,
	A.surrogate_name,
	A.consents_homebound,
	A.demographic_access_to_transportation,
	A.demographic_agree_to_release_address_to_driver,
	A.demographic_agree_outside_contact,
	A.demographic_procedure_agree_experimental_medication,
	A.demographic_procedure_consent_autopsy,
	A.demographic_procedure_consent_autopsy_eyes,
	A.demographic_procedure_consent_autopsy_skin,
	A.demographic_procedure_consent_autopsy_chord,
	A.demographic_procedure_agree_consent_imaging,
	A.demographic_procedure_agree_consent_imaging_con,
	A.demographic_procedure_agree_consent_imaging_note,
	A.demographic_procedure_agree_lumbar_puncture,
	A.demographic_procedure_agree_lumbar_puncture_con,
	A.demographic_procedure_agree_consent_lumbar_puncture_note,
	A.demographic_procedure_agree_consent_pet_imaging,
	A.demographic_procedure_agree_consent_pet_imaging_con,
	A.demographic_procedure_agree_consent_pet_note,
	A.demographic_procedure_agree_consent_saliva,
	A.demographic_procedure_agree_consent_saliva_con,
	A.demographic_procedure_agree_consent_saliva_note,
	A.demographic_procedure_agree_consent_stool,
	A.demographic_procedure_agree_consent_skin_punch,
	A.demographic_procedure_agree_consent_tcd_pwv,
	A.dod,
	A.time_died,
	A.cause_of_death,
	A.where_died,
	A.autopsy,
	A.autopsy_letter_date_sent,
	A.sympathy_letter_date_sent,
	A.demographic_procedure_agree_body_donation,
	A.path_key,
	A.non_adc_autopsy,
	A.sympathy_card_sent,
	A.death_autopsy_notes,
	A.demographic_last_agreement_update_date
FROM 
	%s AS A LEFT JOIN
	%s AS B ON A.id = B.subject_id LEFT JOIN
	%s AS C ON A.id = C.subject_id
WHERE 
	A.id = $1 AND
	C.protocol_id = 346
`, subjectTablename, recruitmentInfoTablename, subjectReferredTablename)

var mriFormQueryBySubjectID = fmt.Sprintf(`
SELECT
	id,
	mri_contraindicat_pacemaker,
	mri_contraindicat_pacemaker_note,
	mri_contraindicat_metalhead,
	mri_contraindicat_metalhead_note,
	mri_contraindicat_metaleyes,
	mri_contraindicat_metaldevice,
	mri_contraindicat_metaldevice_note,
	mri_metal_dental,
	mri_bone_joint_surg,
	mri_weight_req,
	mri_pregnant,
	mri_claustrophobia,
	mri_med_prob_laying,
	mri_yes_laying_pain,
	mri_iud,
	mri_surgey_vessels,
	mri_yes_surgery_vessels,
	mri_metal_body,
	mri_yes_metal_body,
	mri_unremove_pierce,
	mri_yes_unremove_pierce,
	mri_cerebrospinal_shunt,
	mri_tattoo_dyes,
	mri_yes_tats_dyes,
	mri_prev_surgery,
	mri_surgery_date,
	mri_surgery_details,
	mri_medcon_mri,
	mri_yes_medcon_mri,
	mri_asthma_allergies,
	mri_yes_asthma_allergies,
	mri_transdermal_patch,
	mri_yes_trans_patch,
	mri_hear_aids_dentures,
	mri_notes,
	mri_last_updated,
	demographic_procedure_agree_consent_imaging_con,
	demographic_procedure_agree_consent_imaging_note
FROM %s
WHERE id = $1
`, subjectTablename)

var lpFormQueryBySubjectID = fmt.Sprintf(`
SELECT
	id,
	lp_head_injuries,
	lp_med_conflcit_clot,
	lp_disease_conflcit_clot,
	lp_neurological_problems,
	lp_allergy_lla,
	lp_notes,
	lp_spinal_injury,
  	lp_spinal_injury_note,
  	lp_spinal_fusion,
  	lp_spinal_fusion_note,
  	lp_spinal_stenosis,
  	lp_scoliosis,
  	lp_bmi,
	lp_last_updated,
	demographic_procedure_agree_lumbar_puncture_con,
	demographic_procedure_agree_consent_lumbar_puncture_note
FROM %s
WHERE id = $1
`, subjectTablename)

var petFormQueryBySubjectID = fmt.Sprintf(`
SELECT
	id,
	pet_hist_rad_therapy,
	pet_recent_pet_scan,
	pet_date_last_pet,
	pet_notes,
	pet_last_updated,
	demographic_procedure_agree_consent_pet_imaging_con,
	demographic_procedure_agree_consent_pet_note
FROM %s
WHERE id = $1
`, subjectTablename)

type subjectRegistryClient struct {
	DBClient domain.DBAccessor
}

// ReadBySubjectID implements domain.SubjectRegistryAccessor.
// Return subjectRegistry entry from table by SubjectID.
// Return result as either single entry in array or empty array.
// Return error if query is unsuccessful.
func (client subjectRegistryClient) ReadBySubjectID(subjectId int64) ([]domain.SubjectRegistry, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.ReadBySubjectID")

	registry := []domain.SubjectRegistry{}

	err := client.DBClient.DB().Select(&registry, subjectRegistryQueryBySubjectID, subjectId)

	if err != nil {
		logger.DBLogger.Error("Error on subjectRegistryClient.DBClient.DB().Select()", slog.Group(
			"params",
			"registry", &registry,
			"subjectRegistryQueryBySubjectID", subjectRegistryQueryBySubjectID,
			"subjectId", subjectId), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.ReadBySubjectID")

	return registry, err
}

func NewSubjectRegistryClient(msc domain.DBAccessor) domain.SubjectRegistryAccessor {
	return subjectRegistryClient{
		DBClient: msc,
	}
}

func (client subjectRegistryClient) readByID(id int64) (domain.SubjectRegistry, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.ReadBySubjectID")

	registry := domain.SubjectRegistry{}

	err := client.DBClient.DB().Get(&registry, subjectRegistryQueryBySubjectID, id)

	if err != nil {
		logger.DBLogger.Error("Error on subjectRegistryClient.DBClient.DB().Get()", slog.Group(
			"params",
			"registry", &registry,
			"subjectRegistryQueryBySubjectID", subjectRegistryQueryBySubjectID,
			"id", id), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.ReadBySubjectID")
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.ReadBySubjectID")

	return registry, err
}

func (client subjectRegistryClient) ReadMriFormByID(id int64) (domain.MriScreeningForm, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.readMriFormByID")

	form := domain.MriScreeningForm{}

	err := client.DBClient.DB().Get(&form, mriFormQueryBySubjectID, id)

	if err != nil {
		logger.DBLogger.Error("Error on subjectRegistryClient.DBClient.DB().Get()", slog.Group(
			"params",
			"registry", &form,
			"mriFormQueryBySubjectID", mriFormQueryBySubjectID,
			"id", id), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.readMriFormByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.readMriFormByID")

	return form, err
}

func (client subjectRegistryClient) ReadLpFormByID(id int64) (domain.LpScreeningForm, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.readLpFormByID")

	form := domain.LpScreeningForm{}

	err := client.DBClient.DB().Get(&form, lpFormQueryBySubjectID, id)

	if err != nil {
		logger.DBLogger.Error("Error on subjectRegistryClient.DBClient.DB().Get()", slog.Group(
			"params",
			"registry", &form,
			"lpFormQueryBySubjectID", lpFormQueryBySubjectID,
			"id", id), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.readLpFormByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.readLpFormByID")

	return form, err
}

func (client subjectRegistryClient) ReadPetFormByID(id int64) (domain.PetScreeningForm, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.readPetFormByID")

	form := domain.PetScreeningForm{}

	err := client.DBClient.DB().Get(&form, petFormQueryBySubjectID, id)

	if err != nil {
		logger.DBLogger.Error("Error on subjectRegistryClient.DBClient.DB().Get()", slog.Group(
			"params",
			"registry", &form,
			"petFormQueryBySubjectID", petFormQueryBySubjectID,
			"id", id), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.readPetFormByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.readPetFormByID")

	return form, err
}

func (client subjectRegistryClient) checkSubjectReferredUpdate(subjectRegistry domain.SubjectRegistry) bool {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.checkSubjectReferredUpdate")

	fieldTypes := reflect.TypeOf(subjectRegistry)
	fieldVals := reflect.ValueOf(subjectRegistry)

	for i := 0; i < fieldTypes.NumField(); i++ {
		if (fieldTypes.Field(i).Tag.Get("tbl") == subjectReferredTablename) && !(fieldVals.Field(i).IsZero()) {
			logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.checkSubjectReferredUpdate")

			return true
		}
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.checkSubjectReferredUpdate")

	return false
}

func (client subjectRegistryClient) Update(id int64, subjectRegistry domain.SubjectRegistry, fields []string) (domain.SubjectRegistry, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.Update")

	emptySubjectRegistry := domain.SubjectRegistry{}
	oldSubjectRegistry, err := client.readByID(id)
	if err != nil {
		logger.DBLogger.Error(fmt.Sprintf("Error on subjectRegistryClient.readByID(), Issue looking up by id [%d] ", id), slog.Group(
			"params",
			"id", id), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.Update")

		return emptySubjectRegistry, fmt.Errorf("subjectRegistryClient.Update issue looking up by id [%d] %s", id, err)
	}
	if len(fields) == 0 {
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.Update")

		return oldSubjectRegistry, err
	}

	tx := client.DBClient.DB().MustBegin()

	subjectRegistry.ID = id

	if client.checkSubjectReferredUpdate(subjectRegistry) {
		subjectRegistry.ProtocolID = 346
	}
	_, err = ProcessMultiTableUpdate(*tx, subjectRegistry, map[string][][]string{
		subjectTablename:         {{"id", "subject_id"}},
		subjectReferredTablename: {{"subject_id", "subject_id"}, {"protocol_id", "protocol_id"}},
		recruitmentInfoTablename: {{"subject_id", "subject_id"}},
	}, fields, true)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.Update")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.Update")

		return emptySubjectRegistry, fmt.Errorf("subjectRegistryClient.Update: %s", err)
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.Update")

	return client.readByID(id)
}

func (client subjectRegistryClient) UpdateMriForm(id int64, mriForm domain.MriScreeningForm, fields []string) (domain.MriScreeningForm, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateMriForm")

	emptyForm := domain.MriScreeningForm{}

	query := CreateUpdateQuery(subjectTablename, mriForm, fields)
	tx := client.DBClient.DB().MustBegin()

	mriForm.SubjectID = id
	if _, err := tx.NamedExec(query, mriForm); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on subjectRegistry! Unable to rollback", "error", rollbackErr.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateMriForm")
			logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateMriForm")

			return emptyForm, fmt.Errorf("UPDATE critical error on subjectRegistry! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", subjectTablename), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateMriForm")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateMriForm")

		return emptyForm, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", subjectTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on subjectRegistry! Unable to complete transactions", "error", commitErr.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateMriForm")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateMriForm")

		return emptyForm, fmt.Errorf("UPDATE failure on subjectRegistry! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateMriForm")

	return client.ReadMriFormByID(id)
}

func (client subjectRegistryClient) UpdateLpForm(id int64, lpForm domain.LpScreeningForm, fields []string) (domain.LpScreeningForm, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateLpForm")

	emptyForm := domain.LpScreeningForm{}

	query := CreateUpdateQuery(subjectTablename, lpForm, fields)
	tx := client.DBClient.DB().MustBegin()

	lpForm.SubjectID = id
	if _, err := tx.NamedExec(query, lpForm); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on subjectRegistry! Unable to rollback", "error", rollbackErr.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateLpForm")
			logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateLpForm")

			return emptyForm, fmt.Errorf("UPDATE critical error on subjectRegistry! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", subjectTablename), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateLpForm")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateLpForm")

		return emptyForm, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", subjectTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on subjectRegistry! Unable to complete transactions", "error", commitErr.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateLpForm")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateLpForm")

		return emptyForm, fmt.Errorf("UPDATE failure on subjectRegistry! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdateLpForm")

	return client.ReadLpFormByID(id)
}

func (client subjectRegistryClient) UpdatePetForm(id int64, petForm domain.PetScreeningForm, fields []string) (domain.PetScreeningForm, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdatePetForm")

	emptyForm := domain.PetScreeningForm{}

	query := CreateUpdateQuery(subjectTablename, petForm, fields)
	tx := client.DBClient.DB().MustBegin()

	petForm.SubjectID = id
	if _, err := tx.NamedExec(query, petForm); err != nil {
		if rollbackErr := tx.Rollback(); rollbackErr != nil {
			logger.DBLogger.Error("UPDATE critical error on subjectRegistry! Unable to rollback", "error", rollbackErr.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdatePetForm")
			logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdatePetForm")

			return emptyForm, fmt.Errorf("UPDATE critical error on subjectRegistry! Unable to rolback, error: %s", rollbackErr)
		}
		logger.DBLogger.Error(fmt.Sprintf("error on %s detected. ROLLBACK successful", subjectTablename), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdatePetForm")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdatePetForm")

		return emptyForm, fmt.Errorf("error on %s detected. ROLLBACK successful, error: %s", subjectTablename, err)
	}

	if commitErr := tx.Commit(); commitErr != nil {
		logger.DBLogger.Error("UPDATE failure on subjectRegistry! Unable to complete transactions", "error", commitErr.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdatePetForm")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdatePetForm")

		return emptyForm, fmt.Errorf("UPDATE failure on subjectRegistry! Unable to complete transactions, error: %s", commitErr)
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.UpdatePetForm")

	return client.ReadPetFormByID(id)
}

// Create implements domain.subjectRegistryAccessor.
// Return ID of subjectRegistry inserted into table.
// Return error upon encountering any failure in query or if ID is invalid.
func (client subjectRegistryClient) Create(subjectRegistry domain.SubjectRegistry) (int64, error) {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.Create")

	tx := client.DBClient.DB().MustBegin()

	newIDMap, err := ProcessMultiTableInsert(*tx, subjectRegistry, map[string][][]string{
		subjectTablename:         {{"id", "subject_id"}},
		subjectReferredTablename: {{"subject_id", "subject_id"}},
		recruitmentInfoTablename: {{"subject_id", "subject_id"}},
	}, true)
	if err != nil {
		logger.DBLogger.Error("Error on ProcessMultiTableInsert", "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.Create")
		logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.Create")

		return -1, fmt.Errorf("subjectRegistryClient.Create: %s", err)
	}

	var newID int64
	for tbl := range newIDMap {
		newID = newIDMap[tbl]
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.Create")

	return newID, nil
}

// Need to test
// DeleteByID implements domain.SubjectRegistryAccessor.
// DeleteByID entry from SubjectRegistry table by ID.
// Return error if deletion is unsuccessful.
func (client subjectRegistryClient) DeleteByID(id int64) error {
	logger.DBLogger.Info("Start", "service", "subjectRegistryClient", "function", "subjectRegistryClient.DeleteByID")

	err := client.DBClient.DeleteByID(id, subjectTablename)

	if err != nil {
		logger.DBLogger.Error("Error on subjectRegistryClient.DBClient.DeleteByID()", slog.Group(
			"params",
			"id", id,
			"subjectTablename", subjectTablename), "error", err.Error(), "service", "subjectRegistryClient", "function", "subjectRegistryClient.DeleteByID")
	}

	logger.DBLogger.Info("Done", "service", "subjectRegistryClient", "function", "subjectRegistryClient.DeleteByID")

	return err
}
