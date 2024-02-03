package domain

import (
	"time"

	"github.com/go-chi/render"
)

type RecruitmentInfo struct {
	ID                         int64      `json:"id" validate:"isdefault"`
	CreateDate                 time.Time  `json:"create_date" validate:"omitempty"`
	CreateBy                   NullString `json:"create_by" validate:"omitempty"`
	SubjectID                  int64      `json:"subject_id" validate:"required"`
	ExcludeAll                 Bool       `json:"exclude_all_protocols"`
	ExcludeProtocolsDate       NullDate   `json:"exclude_all_date" validate:"omitempty"`
	ExcludeProtocolsReason     string     `json:"exclude_all_reason"`
	ReferralSourceCombo        string     `json:"referral_source_combo" validate:"omitempty"`
	ReferralIsNonProfCombo     string     `json:"referral_is_nonprof_combo"`
	FacilitatingProgramIDCombo string     `json:"facilitating_program_combo" validate:"omitempty"`
	InitialContactDate         NullDate   `json:"initial_contact_date" validate:"omitempty"`
	ReferringPhysicianName     NullString `json:"referring_physician_name" validate:"omitempty"`
	ReferralComments           string     `json:"referral_comments"`
	RecruitmentInfoComments    string     `json:"comments"`
	PacketMailedDate1          NullDate   `json:"med_record_packet_mailed_date_1" validate:"omitempty"`
	PacketMailedDate2          NullDate   `json:"med_record_packet_mailed_date_2" validate:"omitempty"`
	SignedAuthRcvdDate         NullDate   `json:"med_record_signed_auth_receive_date" validate:"omitempty"`
	PermissionStatusDate       NullDate   `json:"med_record_permission_receive_date" validate:"omitempty"`
	EnrollmentStatusDate       NullDate   `json:"med_record_enrollment_status_send_date" validate:"omitempty"`
}

type RecruitmentInfoAccessor interface {
	ReadBySubjectID(subjId int64) ([]RecruitmentInfo, error)
	Create(recruitment RecruitmentInfo) (int64, error)
	Update(id int64, recruitment RecruitmentInfo, fields []string) (RecruitmentInfo, error)
	DeleteByID(id int64) error
	DeleteAll() error
}

func GetRecruitmentInfoRenderer(recruitments []RecruitmentInfo) render.Renderer {
	return &getRenderer[RecruitmentInfo]{
		Data:           recruitments,
		HTTPStatusCode: 200,
	}
}

func GetRecruitmentInfoRangeRenderer(recruitments []RecruitmentInfo, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[RecruitmentInfo]{
		Data:           recruitments,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostRecruitmentInfoRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func PatchRecruitmentInfoRenderer(recruitment RecruitmentInfo) render.Renderer {
	return &patchRenderer[RecruitmentInfo]{
		HTTPStatusCode: 200,
		Data:           recruitment,
	}
}

func DeleteRecruitmentInfoRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
