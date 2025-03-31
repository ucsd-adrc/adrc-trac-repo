package api

import (
	"database/sql"
	"fmt"
	"net/http"
	"slices"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

var validComboTbl = []string{
	"combo_facilitating_program",
	"combo_funding_src",
	"combo_protocol_status",
	"combo_tbl_protocol",
	"combo_referral_src",
	"combo_referred_status",
	"combo_subject_referred_status",
	"combo_scanner_type",
	"combo_scanner_location",
	"combo_scanner_availability",
	"combo_pet_yes_no",
	"combo_pet_image_type",
	"combo_subject_language",
	"combo_dx",
	"tbl_combodx_source",
	"combo_subject_screen_category",
	"combo_yes_no_med_hx",
	"combo_demographic_sex_at_birth",
	"combo_demographic_gender",
	"combo_demographic_marital_status",
	"combo_demographic_handedness",
	"combo_yes_no_unknown",
	"combo_demographic_race",
	"combo_yes_no_decline",
	"combo_demographic_country_origin",
	"combo_demographic_language",
	"combo_subject_contact_type",
	"combo_demographic_language_degree",
	"combo_subject_contact_relationship",
	"combo_subject_contact_facility_type",
	"combo_yes_no",
	"combo_yes_no_na",
	"combo_feedback_letter_sent",
	"combo_yes_no_maybe",
	"combo_subject_consent_version",
	"combo_accepted_rejected",
	"combo_coordinator_location",
	"combo_md_location",
	"combo_psych_location",
	"combo_yes_no_not_recommended",
	"combo_yes_no_unknown_na",
	"combo_agree_outside_contact",
	"combo_yes_unknown",
	"combo_yes_no_empty",
	"combo_staff_type",
	"combo_usps_state_abbrev",
	"combo_staff_location",
	"combo_xfer_center",
	"combo_xfer_direction",
	"combo_salutation",
	"combo_source_protocol",
	"combo_clinical_impression_options",
	"combo_clinical_impression_options_memory_screening",
	"combo_tau_pet_tracers",
	"combo_amyloid_pet_tracers",
	"combo_education_level",
	"combo_communications_log_regarding",
	"combo_communications_log_outcome_email",
	"combo_communications_log_outcome_phone",
	"combo_communications_log_outcome_other",
	"combo_communications_log_spoke_to",
	"combo_communications_log_type_of_contact_email",
	"combo_communications_log_type_of_contact_phone",
	"combo_communications_log_type_of_contact_other",
	"combo_referred_reason",
}

const ComboTblRoute = "/combo"
const comboTblnameUrlParam = "tbl_name"

type ComboTblHandler struct {
	comboTblClient domain.ComboTblAccessor
	validate       *validator.Validate
}

// Constructs ComboTblHandler, passing in client for db interaction.
func NewComboTblHandler(comboTblClient domain.ComboTblAccessor, v *validator.Validate) *ComboTblHandler {
	return &ComboTblHandler{
		comboTblClient: comboTblClient,
		validate:       v,
	}
}

// Handle HTTP GET request for combo table.
// Send err response if query params are invalid.
// Send appropriate error response if encountered internally.
// Rely on Renderer for JSON response.
func (handler *ComboTblHandler) GetComboTbl(w http.ResponseWriter, r *http.Request) {
	tblnameParam := chi.URLParam(r, comboTblnameUrlParam)

	validate_name := slices.Contains(validComboTbl, tblnameParam)
	if !validate_name {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", comboTblnameUrlParam, tblnameParam)))
		return
	}

	if tblnameParam == "combo_staff_location" {
		comboTbl, err := handler.comboTblClient.ReadStaffLocation(tblnameParam)
		if err != nil {
			if err == sql.ErrNoRows {
				render.Render(w, r, domain.GetComboTblRenderer([]domain.ComboTbl{}))
				return
			}
			render.Render(w, r, ErrServerError(err))
			return
		}
		render.Render(w, r, domain.GetComboTblStaffLocationRenderer(comboTbl))
		return
	}

	if tblnameParam == "combo_usps_state_abbrev" {
		comboTbl, err := handler.comboTblClient.ReadUSPSStateAbbrev(tblnameParam)
		if err != nil {
			if err == sql.ErrNoRows {
				render.Render(w, r, domain.GetComboTblUSPSStateAbbrevRenderer([]domain.ComboTblUSPSStateAbbrev{}))
				return
			}
			render.Render(w, r, ErrServerError(err))
			return
		}
		render.Render(w, r, domain.GetComboTblUSPSStateAbbrevRenderer(comboTbl))
		return
	}

	comboTbl, err := handler.comboTblClient.ReadAll(tblnameParam)
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetComboTblRenderer([]domain.ComboTbl{}))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}
	render.Render(w, r, domain.GetComboTblRenderer(comboTbl))
}
