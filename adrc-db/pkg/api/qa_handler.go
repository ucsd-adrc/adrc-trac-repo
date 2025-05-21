package api

import (
	"database/sql"
	"encoding/csv"
	"fmt"
	"net/http"
	"strconv"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/render"
	"github.com/go-playground/validator/v10"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

const QuerySubjectReferredLabCountRoute = "/qry_subject_referred_lab_record_count"
const QuerySchedulingBeataRoute = "/qry_scheduling_beata"
const QueryConsentAutopsy = "/qry_consent_autopsy"
const QueryBeataAlgorithmRoute = "/qry_beata_algorithm"
const QuerySubjectLabLPRoute = "/qry_subject_lab_lp"
const QuerySubjectLabMri = "/qry_subject_lab_mri"
const QuerySubjectLabPet = "/qry_subject_lab_pet"
const QueryMailingList = "/qry_mailing_list"
const QueryMailingListHispanic = "/qry_mailing_list_hispanic"
const QueryNeuroNotInSDSCRoute = "/qry_neuro_not_entered_at_sdsc"
const QueryOldPendingProtocols = "/qry_old_pending_protocols"
const QueryEmailingListActive = "/qry_emailing_list_active"
const QueryEmailingList = "/qry_emailing_list"
const QueryEmailingListEBlastsOK = "/qry_emailing_list_eblasts_ok"
const QueryEmailingListEBlastsOKNoLong = "/qry_emailing_list_eblasts_ok_no_long"
const QueryEmailingStaff = "/qry_emailing_staff"
const QuerySubjectContactsList = "/qry_subjects_contacts_list"
const QueryNursingLabel = "/qry_nursing_label"

type queryHandler[T any] struct {
	queryClient domain.QueryAccessor[T]
	validate    *validator.Validate
}

func NewQueryHandler[T any](q domain.QueryAccessor[T], v *validator.Validate) *queryHandler[T] {
	return &queryHandler[T]{
		queryClient: q,
		validate:    v,
	}
}

func (handler *queryHandler[T]) GetQueryById(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, "id")

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", "id", idParam)))
		return
	}

	var results []T = []T{}
	if err := handler.queryClient.ReadByID(&results, id); err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetQueryRenderer[T](results))
			return
		}

		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetQueryRenderer[T](results))
}

func (handler *queryHandler[T]) GetQueryByIdAndYrInStudy(w http.ResponseWriter, r *http.Request) {
	idParam := chi.URLParam(r, "id")

	id, err := strconv.ParseInt(idParam, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid %s: %s", "id", idParam)))
		return
	}

	yrInStudy := r.URL.Query().Get("yrInStudy")

	yr, err := strconv.ParseInt(yrInStudy, 10, 64)
	if err != nil {
		render.Render(w, r, ErrInvalidRequest(fmt.Errorf("invalid query param value (yrInStudy). Expected: int, Got: %s", yrInStudy)))
		return
	}

	var results []T = []T{}
	err = handler.queryClient.ReadByIDAndYrInStudy(&results, int64(id), yr)
	if err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetQueryRenderer[T](results))
			return
		}
		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetQueryRenderer[T](results))
}

func (handler *queryHandler[T]) GetQuery(w http.ResponseWriter, r *http.Request) {
	var results []T
	queryType, statusOk := r.Context().Value("queryType").(string)

	if !statusOk || queryType == "" {
		queryType = "any"
	}

	if err := handler.queryClient.ReadAll(&results, queryType); err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetQueryRenderer[T](results))
			return
		}

		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetQueryRenderer[T](results))
}

func (handler *queryHandler[T]) GetCSV(w http.ResponseWriter, r *http.Request) {
	var results []T
	queryType, statusOk := r.Context().Value("queryType").(string)

	if !statusOk || queryType == "" {
		queryType = "any"
	}

	if err := handler.queryClient.ReadAll(&results, queryType); err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetQueryRenderer[T](results))
			return
		}

		render.Render(w, r, ErrServerError(err))
		return
	}

	writer := csv.NewWriter(w)
	data := [][]string{}

	if err := writer.WriteAll(data); err != nil {
		if err == sql.ErrNoRows {
			render.Render(w, r, domain.GetQueryRenderer[T](results))
			return
		}

		render.Render(w, r, ErrServerError(err))
		return
	}

	render.Render(w, r, domain.GetQueryRenderer[T](results))
}
