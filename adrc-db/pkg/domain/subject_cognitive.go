package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectCognitive struct {
	ID                        int64     `json:"id" validate:"isdefault"`
	CreateDate                time.Time `json:"create_date" validate:"omitempty"`
	CreateBy                  string    `json:"create_by" validate:"required"`
	ContactMemoryProbOnsetYr  string    `json:"contact_memory_prob_onset_yr"`
	ContactDX                 string    `json:"contact_dx"`
	ContactDiagnosisDate      string    `json:"contact_diagnosis_date"`
	ContactDXSource           string    `json:"contact_dx_source"`
	MSBrainScan               string    `json:"ms_brainscan"`
	ContMemProbDesc           string    `json:"cont_MemProb_desc"`
	MMSE                      string    `json:"mmse"`
	MMSEDate                  NullDate  `json:"mmse_date"`
	MMSEComment               string    `json:"mmse_comment"`
	MoCA                      int64     `json:"MoCA"`
	MoCADate                  NullDate  `json:"MoCAdate"`
	MoCAComment               string    `json:"moca_comment"`
	DRS                       int64     `json:"drs"`
	DRSDate                   NullDate  `json:"drs_date"`
	DRSComment                string    `json:"drs_comment"`
	MSDayDate                 string    `json:"ms_day_date"`
	MSDayCategory             string    `json:"ms_day_category"`
	MSDayWMSRImmediateRecallA string    `json:"ms_day_wms_r_immediate_recall_A"`
	MSDayWMSRDelayedRecallA   string    `json:"ms_day_wms_r_delayed_recall_A"`
	MoCAVisual                int64     `json:"MoCA_visual"`
	MoCANaming                int64     `json:"MoCA_naming"`
	MoCADigit                 int64     `json:"MoCA_digit"`
	MoCAVigilance             int64     `json:"MoCA_vigilance"`
	MoCASubstract             int64     `json:"MoCA_subtract"`
	MoCARepetition            int64     `json:"MoCA_repetition"`
	MoCAFluency               int64     `json:"MoCA_fluency"`
	MoCAAbstract              int64     `json:"MoCA_abstract"`
	MoCARecall                int64     `json:"MoCA_recall"`
	MoCARecallCueCat          int64     `json:"MoCA_recall_cue_cat"`
	MoCARecallCuechoice       int64     `json:"MoCA_recall_cue_choice"`
	MoCAOrient                int64     `json:"MoCA_orient"`
	MSDaySelfAssessQ1B        string    `json:"ms_day_self_assess_q1b"`
	MSDaySelfAssessQ2B        string    `json:"ms_day_self_assess_q2b"`
	MSDaySelfAssessQ3B        string    `json:"ms_day_self_assess_q3b"`
	MSDaySelfAssessQ4B        string    `json:"ms_day_self_assess_q4b"`
	MSDaySelfAssessQ5B        string    `json:"ms_day_self_assess_q5b"`
	MSDaySelfAssessQ6B        string    `json:"ms_day_self_assess_q6b"`
	MSDaySelfAssessQ7B        string    `json:"ms_day_self_assess_q7b"`
	MSDaySelfAssessQ8B        string    `json:"ms_day_self_assess_q8b"`
	MSDaySelfAssessQ9B        string    `json:"ms_day_self_assess_q9b"`
	MSDaySelfAssessQ10B       int64     `json:"ms_day_self_assess_q10b"`
	MSDaySelfAssessQ11B       string    `json:"ms_day_self_assess_q11b"`
	ContactMemoryProb         string    `json:"contact_memory_prob"`
	CERADTrial1               int       `json:"CERAD_Trial1"`
	CERADTrial2               string    `json:"CERAD_Trial2"`
	CERADTrial3               int       `json:"CERAD_Trial3"`
	CERADRecog                int       `json:"CERAD_Recog"`
	MSDayMMSE                 int       `json:"ms_day_mmse"`

	LstMOCAYr     string   `json:"LstMOCAYr"`
	LstMOCAdat    string   `json:"LstMOCAdat"`
	LstMOCA       string   `json:"LstMOCA"`
	LstMMSYr      int      `json:"LstMMSYr"`
	LstMMSdat     NullDate `json:"LstMMSdat"`
	LstMMS        int64    `json:"LstMMS"`
	LstDRSYr      int64    `json:"LstDRSYr"`
	LstDRS        int64    `json:"LstDRS"`
	LstCDRYr      int64    `json:"LstCDRYr"`
	LstCDRdat     NullDate `json:"LstCDRdat"`
	CDRGLOB       int64    `json:"CDRGLOB"`
	LstCOGSTATYr  int64    `json:"LstCOGSTATYr"`
	LstCOGSTATdat NullDate `json:"LstCOGSTATdat"`
	LstCOGSTAT    int64    `json:"LstCOGSTAT"`
	LstCOGMEMYr   int64    `json:"LstCOGMEMYr"`
	LstCOGMEMdat  NullDate `json:"LstCOGMEMdat"`
	LstCOGMEM     int64    `json:"LstCOGMEM"`
	LstCOGLANYr   int64    `json:"LstCOGLANYr"`
	LstCOGLANdat  NullDate `json:"LstCOGLANdat"`
	LstCOGLAN     int64    `json:"LstCOGLAN"`
	LstCOGATTYr   int64    `json:"LstCOGATTYr"`
	LstCOGATTdat  NullDate `json:"LstCOGATTdat"`
	LstCOGATT     int64    `json:"LstCOGATT"`
	LstCOGEXYr    int64    `json:"LstCOGEXYr"`
	LstCOGEXdat   NullDate `json:"LstCOGEXdat"`
	LstCOGEX      int64    `json:"LstCOGEX"`
	LstCOGVISYr   int64    `json:"LstCOGVISYr"`
	LstCOGVISdat  NullDate `json:"LstCOGVISdat"`
	LstCOGVIS     int64    `json:"LstCOGVIS"`
	LstDXNYr      string   `json:"LstDXNYr"`
	LstDXNdat     string   `json:"LstDXNdat"`
	LstDXN        string   `json:"LstDXN"`
	LstDxYr       int64    `json:"LstDxYr"`
	LstDXDAT      NullDate `json:"LstDXDAT"`
	MCIMEM        string   `json:"MCIMEM"`
	MCILAN        string   `json:"MCILAN"`
	MCIATT        string   `json:"MCIATT"`
	MCIEX         string   `json:"MCIEX"`
	MCIVIS        string   `json:"MCIVIS"`
}

type SubjectCognitiveAccessor interface {
	ReadByID(id int64) (SubjectCognitive, error)
	ReadAll() ([]SubjectCognitive, error)
	ReadRange(int64, int64) ([]SubjectCognitive, int64, error)
	Create(subjectCog SubjectCognitive) (int64, error)
	Update(id int64, subjectCog SubjectCognitive, fields []string) (SubjectCognitive, error)
	DeleteByID(id int64) error
	DeleteAll() error
}

func GetSubjectCognitiveRenderer(subjectCogs []SubjectCognitive) render.Renderer {
	return &getRenderer[SubjectCognitive]{
		Data:           subjectCogs,
		HTTPStatusCode: 200,
	}
}

func GetSubjectCognitiveRangeRenderer(subjectCogs []SubjectCognitive, total int64, offset int64) render.Renderer {
	return &getRangeRenderer[SubjectCognitive]{
		Data:           subjectCogs,
		Offset:         offset,
		Total:          total,
		HTTPStatusCode: 200,
	}
}

func PostSubjectCognitiveRenderer(id int64) render.Renderer {
	return &postRenderer{
		ID:             id,
		HTTPStatusCode: 201,
	}
}

func PatchSubjectCognitiveRenderer(subjectCog SubjectCognitive) render.Renderer {
	return &patchRenderer[SubjectCognitive]{
		HTTPStatusCode: 200,
		Data:           subjectCog,
	}
}

func DeleteSubjectCognitiveRenderer() render.Renderer {
	return &deleteRenderer{
		HTTPStatusCode: 204,
	}
}
