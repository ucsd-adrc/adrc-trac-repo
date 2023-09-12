package domain

type MedRecord struct {
	ID              int64    `json:"id" validate:"isdefault"`
	StaffID         int64    `json:"staff_id" validate:"required"`
	SubjID          int64    `json:"subject_id" validate:"required"`
	RequestHasSent  bool     `json:"request_sent" validate:"omitempty"`
	RequestSentDate NullDate `json:"request_date" validate:"omitempty"`
	RequestNote     string   `json:"request_note"`
}

type MedRecordAccessor interface {
	Create(MedRecord) (int64, error)
	ReadBySubjectID(subjId int64) ([]MedRecord, error)
	Delete(id int64) error
}
