package db

import (
	"fmt"
	"log/slog"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/logger"
)

const subjectLabLPLastViewname = `qry_subject_lab_lp_last`
const subjectLabMriLastViewname = `qry_subject_lab_mri_last`
const subjectLabPetAmyLastViewname = `qry_subject_lab_pet_amy_last`
const subjectLabPetTauLastViewname = `qry_subject_lab_pet_tau_last`
const subjectLastVisitViewname = `qry_last_visit`

var dwsQueryByID = fmt.Sprintf(`
SELECT 
  A.id, 
  A.adrc_long_id,
  A.initials,
  A.dob,
  A.dod,
  CASE
      WHEN dod IS NOT NULL THEN EXTRACT(YEAR FROM AGE(dod, dob))
      ELSE EXTRACT(YEAR FROM AGE(dob))
  END 			AS age,
  A.demographic_gender,
  A.education_level,
  A.demographic_language_testing,
  A.veteran,
  A.subject_occupation,
  A.demographic_agree_consent_surrogate_signed,
  COALESCE ((
    SELECT j.relationship_with_subject
    FROM %s as j
    WHERE a.id = j.subject_id
    AND j.contact_type = 'Informant'
  ), '') AS relationship_with_subject,
  B.nurse AS coordinator, 
  B.exam_date AS exam_date, 
  B.psych_date AS last_psych_date, 
  B.yr_in_study_nursing AS yr_in_study, 
  A.demographic_procedure_agree_lumbar_puncture AS agree_to_lp, 
  A.demographic_procedure_agree_consent_imaging AS agree_to_mri, 
  A.demographic_procedure_agree_consent_pet_imaging AS agree_to_pet,
  A.demographic_procedure_agree_consent_lumbar_puncture_note, 
  A.demographic_procedure_agree_consent_imaging_note, 
  A.demographic_procedure_agree_consent_pet_note,
  CASE
    WHEN A.demographic_procedure_agree_lumbar_puncture_con = 'Yes'
    THEN 'MEDS_INFR_BLOOD_CLOT: ' || COALESCE(A.lp_med_conflcit_clot, 'NULL')
  END AS contra_lp,
  CASE
    WHEN A.demographic_procedure_agree_consent_imaging_con = 'Yes'
    THEN 'PACEMAKER: ' || COALESCE(A.mri_contraindicat_pacemaker,'NULL') || ', PACEMAKER_NOTE: ' || COALESCE(A.mri_contraindicat_pacemaker_note, 'NULL') ||
			', METAL_HEAD: ' || COALESCE(A.mri_contraindicat_metalhead, 'NULL') || ', METAL_HEAD_NOTE: ' || COALESCE(A.mri_contraindicat_metalhead_note, 'NULL') ||
			', METAL_EYES: ' || COALESCE(A.mri_contraindicat_metaleyes, 'NULL')
  END AS contra_mri,
  A.demographic_procedure_consent_autopsy AS consent_autopsy,
  A.demographic_procedure_agree_consent_autopsy_signed_date AS consent_autopsy_date,
  (
    SELECT i.subject_referred_status_combo
    FROM %s AS i
    WHERE a.id = i.subject_id
    AND i.protocol_id = 55
  ) AS status, 
  A.subject_status_description AS status_description, 
  C.lp_date_extracted AS last_lp,
  C.lp_protocol_title,
  D.scanned_date AS last_mri, 
  D.mri_protocol_title,
  E.amy_scanned_date AS last_pet_amy,
  E.amy_protocol_title AS pet_amy_protocol_title,
  F.tau_scanned_date AS last_pet_tau,
  F.tau_protocol_title AS pet_tau_protocol_title,
  G.referral_source_combo AS recruitment_referral, 
  COALESCE(A.last_dx, H.contact_dx) AS last_diagnosis,
  H.ms_stroke,
  H.ms_stroke_memo,
  H.ms_cancer,
  H.ms_cancer_memo,
  H.ms_diabetes_insulindep,
  H.ms_headtraum_wloss,
  H.ms_trauma_comment,
  H.ms_psychiatric_dx,
  H.ms_psychiatric_dx_memo,
  H.ms_dementia_dx,
  H.ms_dementia_dx_memo,
  H.ms_mci_dx,
  H.ms_mci_dx_memo,
  H.ad_disease_modifying,
  H.ad_disease_modifying_memo,
  H.ad_symptomatic,
  H.ad_symptomatic_memo,
  H.ms_famhxad,
  H.adhx_comment,
  A.wants_diagnosis,
  A.wants_neuropsych,
  A.wants_biomarker,
  A.feedback_to
FROM %s AS A
LEFT JOIN %s AS B ON A.id = B.subject_id
LEFT JOIN %s AS C ON A.id = C.subject_id
LEFT JOIN %s AS D ON A.id = D.subject_id
LEFT JOIN %s AS E ON A.id = E.subject_id
LEFT JOIN %s AS F ON A.id = F.subject_id
LEFT JOIN %s AS G ON A.id = G.subject_id
LEFT JOIN %s AS H ON A.id = H.subject_id
WHERE 
  A.id = $1
ORDER BY 
  A.id;
`, contactsTablename, subjectReferredTablename, subjectTablename, subjectLastVisitViewname, subjectLabLPLastViewname, subjectLabMriLastViewname, subjectLabPetAmyLastViewname, subjectLabPetTauLastViewname, recruitmentInfoTablename, subjectScreenTableName)

var dwsVisitsQueryByID = fmt.Sprintf(`
SELECT
  yr_in_study,
  visit_date,
  contact_memory_prob,
  neuro_dx,
  dx,
  mmse,
  moca,
  moca_mis,
  t_moca,
  drs,
  cdr_glob,
  source_protocol,
  cog_comment
FROM %s
WHERE subject_id = $1
`, visitsTablename)

type dwsClient struct {
	DBClient domain.DBAccessor
}

func NewDWSClient(msc domain.DBAccessor) domain.DWSAccessor {
	return dwsClient{
		DBClient: msc,
	}
}

func (a dwsClient) ReadByID(id int64) (domain.DWS, error) {
	logger.DBLogger.Info("Start", "service", "dwsClient", "function", "dwsClient.ReadByID")

	dws := domain.DWS{}
	dwsVisits := []domain.DWSVisits{}

	err := a.DBClient.DB().Get(&dws, dwsQueryByID, id)
	if err != nil {
		logger.DBLogger.Error("Error on dwsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"dws", &dws,
			"dwsQueryByID", dwsQueryByID,
			"id", id), "error", err.Error(), "service", "dwsClient", "function", "dwsClient.ReadByID")
	}

	err = a.DBClient.DB().Select(&dwsVisits, dwsVisitsQueryByID, id)
	if err != nil {
		logger.DBLogger.Error("Error on dwsClient.DBClient.DB().Get()", slog.Group(
			"params",
			"dwsVisits", &dwsVisits,
			"dwsVisitsQueryByID", dwsVisitsQueryByID,
			"id", id), "error", err.Error(), "service", "dwsClient", "function", "dwsClient.ReadByID")
	}

	dws.Visits = dwsVisits

	logger.DBLogger.Info("Done", "service", "dwsClient", "function", "dwsClient.ReadByID")

	return dws, err
}

var query = `
SELECT protocol_id, subject_referred_status_date, subject_referred_status_combo
FROM tbl_subject_referred
WHERE (subject_referred_status_combo = 'ENROLLED/CONSENTED' OR subject_referred_status_combo = 'POST-CONSENT-COMPLETED') AND subject_id = $1
`

func (c dwsClient) FetchDWSSubjectReferred(id int64) ([]domain.DWSSubjectReferred, error) {
	logger.DBLogger.Info("Start", "service", "dwsClient", "function", "dwsClient.FetchDWSSubjectReferred")

	sub_dws := []domain.DWSSubjectReferred{}

	err := c.DBClient.DB().Select(&sub_dws, query, id)

	if err != nil {
		logger.DBLogger.Error("Error on dwsClient.DBClient.DB().Select()", slog.Group(
			"params",
			"sub_dws", &sub_dws,
			"query", query,
			"id", id), "error", err.Error(), "service", "dwsClient", "function", "dwsClient.FetchDWSSubjectReferred")
	}

	logger.DBLogger.Info("Done", "service", "dwsClient", "function", "dwsClient.FetchDWSSubjectReferred")

	return sub_dws, err
}
