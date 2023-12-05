package domain

import (
	"time"

	"github.com/go-chi/render"
)

type Subject struct {
	ID                     int64     `tbl:"tbl_subject" json:"id" validate:"isdefault"`
	CreateDate             time.Time `tbl:"tbl_subject" json:"create_date" validate:"omitempty"`
	CreateBy               string    `tbl:"tbl_subject" json:"create_by" validate:"required"`
	RegtryId               int64     `tbl:"tbl_subject" json:"regtry_id" validate:"omitempty"`
	FirstName              string    `tbl:"tbl_subject" json:"first_name" validate:"required"`
	MiddleName             string    `tbl:"tbl_subject" json:"middle_name"`
	LastName               string    `tbl:"tbl_subject" json:"last_name" validate:"required"`
	Initials               string    `tbl:"tbl_subject" json:"initials" validate:"isdefault"`
	ExcludeAll             Bool      `tbl:"tbl_recruitment" json:"exclude_all_protocols"`
	ExcludeProtocolsDate   NullDate  `tbl:"tbl_recruitment" json:"exclude_all_date" validate:"omitempty"`
	ExcludeProtocolsReason string    `tbl:"tbl_recruitment" json:"exclude_all_reason"`
	ReferralSourceID       int       `tbl:"tbl_recruitment" json:"referral_source_id"`
	ReferralIsNonProf      Bool      `tbl:"tbl_recruitment" json:"referral_is_nonprof"`
	FacilitatingProgramID  int       `tbl:"tbl_recruitment" json:"facilitating_program_id"`
	InitialContactDate     NullDate  `tbl:"tbl_recruitment" json:"initial_contact_date" validate:"omitempty"`
	ReferralComments       string    `tbl:"tbl_recruitment" json:"referral_comments"`
	RecruitmentComments    string    `tbl:"tbl_recruitment" json:"comments"`
	PacketMailedDate1      NullDate  `tbl:"tbl_recruitment" json:"med_record_packet_mailed_date_1" validate:"omitempty"`
	PacketMailedDate2      NullDate  `tbl:"tbl_recruitment" json:"med_record_poacket_mailed_date_2" validate:"omitempty"`
	SignedAuthRcvdDate     NullDate  `tbl:"tbl_recruitment" json:"med_record_signed_auth_receive_date" validate:"omitempty"`
	PermissionStatusDate   NullDate  `tbl:"tbl_recruitment" json:"med_record_permission_receive_date" validate:"omitempty"`
	EnrollmentStatusDate   NullDate  `tbl:"tbl_recruitment" json:"med_record_enrollment_status_send_date" validate:"omitempty"`
	// ReferringPhysicianName string    `json:"recruitment_referring_physician_name"`
	// HispanicStatus         string    `json:"demographic_hispanic"`
	// PrimaryLanguage        string    `json:"demographic_primary_language"`
	// LastDiagnosis          string    `json:"last_dx"`
	// ContactDiagnosis       string    `json:"contact_dx"`
}

type SubjectAccessor interface {
	ReadByID(id int64) (Subject, error)
	ReadAll() ([]Subject, error)
	ReadRange(int64, int64) ([]Subject, int64, error)
	Create(subject Subject) (int64, error)
	Update(id int64, subject Subject, fields []string) (Subject, error)
	DeleteByID(id int64) error
	DeleteAll() error
}

func GetSubjectRenderer(subjects []Subject) render.Renderer {
	return &getRenderer[Subject]{
		Data:           subjects,
		HTTPStatusCode: 200,
	}
}

func GetSubjectRangeRenderer(subjects []Subject, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[Subject]{
		Data:           subjects,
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

func PatchSubjectRenderer(subject Subject) render.Renderer {
	return &patchRenderer[Subject]{
		HTTPStatusCode: 200,
		Data:           subject,
	}
}

func DeleteSubjectRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
