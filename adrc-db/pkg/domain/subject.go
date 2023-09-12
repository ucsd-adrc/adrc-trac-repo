package domain

import (
	"net/http"
	"time"

	"github.com/go-chi/render"
)

type Subject struct {
	ID                     int64     `json:"id" validate:"isdefault"`
	CreateDate             time.Time `json:"create_date" validate:"omitempty"`
	CreateBy               string    `json:"create_by" validate:"required"`
	RegtryId               int64     `json:"regtry_id" validate:"omitempty"`
	FirstName              string    `json:"first_name" validate:"required"`
	MiddleName             string    `json:"middle_name"`
	LastName               string    `json:"last_name" validate:"required"`
	Initials               string    `json:"initials" validate:"isdefault"`
	ExcludeAll             bool      `json:"recruitment_exclude_all_protocols"`
	ExcludeProtocolsDate   NullDate  `json:"recruitment_exclude_all_date" validate:"omitempty"`
	ExcludeProtocolsReason string    `json:"recruitment_exclude_all_reason"`
	ReferralSourceID       int       `json:"recruitment_referral_source_id"`
	ReferralIsNonProf      bool      `json:"recruitment_referral_is_nonprof"`
	FacilitatingProgramID  int       `json:"recruitment_facilitating_program_id"`
	InitialContactDate     NullDate  `json:"recruitment_initial_contact_date" validate:"omitempty"`
	ReferralComments       string    `json:"recruitment_referral_comments"`
	RecruitmentComments    string    `json:"recruitment_comments"`
	PacketMailedDate1      NullDate  `json:"recruitment_packet_mailed_date_1" validate:"omitempty"`
	PacketMailedDate2      NullDate  `json:"recruitment_packet_mailed_date_2" validate:"omitempty"`
	SignedAuthRcvdDate     NullDate  `json:"recruitment_signed_auth_received" validate:"omitempty"`
	PermissionStatusDate   NullDate  `json:"recruitment_perm_provide_enrollment_status_receive_date" validate:"omitempty"`
	EnrollmentStatusDate   NullDate  `json:"recruitment_enrollment_status_send_date" validate:"omitempty"`
}

type SubjectAccessor interface {
	ReadByID(id int64) (Subject, error)
	ReadAll() ([]Subject, error)
	ReadRange(int64, int64) ([]Subject, int64, error)
	Create(subject Subject) (int64, error)
	DeleteByID(id int64) error
	DeleteAll() error
}

// HTTP response w/ retrieved subjects in JSON body for GET requests.
type getRenderer struct {
	Subjects       []Subject `json:"subjects"`
	HTTPStatusCode int       `json:"-"`
}

// HTTP response w/ retrieved subjects, total for GET requests.
type getRangeRenderer struct {
	Subjects       []Subject `json:"subjects"`
	Offset         int64     `json:"offset"`
	Total          int64     `json:"total"`
	HTTPStatusCode int       `json:"-"`
}

// HTTP response w/ generated ID in JSON body for POST requests.
type postRenderer struct {
	ID             int64 `json:"id"`
	HTTPStatusCode int   `json:"-"`
}

// HTTP response w/o JSON body for DELETE requests.
type deleteRenderer struct {
	HTTPStatusCode int `json:"-"`
}

// Render implements render.Renderer.
func (resp getRenderer) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Render implements render.Renderer.
func (resp getRangeRenderer) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Render implements render.Renderer.
func (resp postRenderer) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

// Render implements render.Renderer.
func (resp deleteRenderer) Render(w http.ResponseWriter, r *http.Request) error {
	render.Status(r, resp.HTTPStatusCode)
	return nil
}

func GetSubjectRenderer(subjects []Subject) render.Renderer {
	return &getRenderer{
		Subjects:       subjects,
		HTTPStatusCode: 200,
	}
}

func GetSubjectRangeRenderer(subjects []Subject, total int64, offset int64) render.Renderer {
	return &getRangeRenderer{
		Subjects:       subjects,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostSubjectRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func DeleteSubjectRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
