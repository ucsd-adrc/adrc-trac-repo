package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectCognitive struct {
	ID                        int64     `json:"id" validate:"isdefault"`
	CreateDate                time.Time `json:"create_date" validate:"omitempty"`
	CreateBy                  string    `json:"create_by" validate:"omitempty"`
	ContactMemoryProbOnsetYr  string    `json:"contact_memory_prob_onset_yr"`
	ContactDX                 string    `json:"contact_dx"`
	ContactDiagnosisDate      string    `json:"contact_diagnosis_date"`
	ContactDXSource           string    `json:"contact_dx_source"`
	MSBrainScan               string    `json:"ms_brainscan"`
	MSBrainScanType           string    `json:"ms_brainscan_type"`
	MSBrainScanDate           string    `json:"ms_brainscan_date"`
	ContMemProbDesc           string    `json:"cont_memprob_desc"`
	MMSE                      int64     `json:"mmse"`
	MMSEDate                  NullDate  `json:"mmse_date" validate:"omitempty"`
	MMSEComment               string    `json:"mmse_comment"`
	MoCA                      int64     `json:"moca"`
	MoCADate                  NullDate  `json:"mocadate" validate:"omitempty"`
	MoCAComment               string    `json:"moca_comment"`
	DRS                       int64     `json:"drs"`
	DRSDate                   NullDate  `json:"drs_date" validate:"omitempty"`
	DRSComment                string    `json:"drs_comment"`
	MSDayDate                 string    `json:"ms_day_date"`
	MSDayCategory             string    `json:"ms_day_category"`
	MSDayWMSRImmediateRecallA string    `json:"ms_day_wms_r_immediate_recall_a"`
	MSDayWMSRDelayedRecallA   string    `json:"ms_day_wms_r_delayed_recall_a"`
	MoCAVisual                int64     `json:"moca_visual"`
	MoCANaming                int64     `json:"moca_naming"`
	MoCADigit                 int64     `json:"moca_digit"`
	MoCAVigilance             int64     `json:"moca_vigilance"`
	MoCASubstract             int64     `json:"moca_subtract"`
	MoCARepetition            int64     `json:"moca_repetition"`
	MoCAFluency               int64     `json:"moca_fluency"`
	MoCAAbstract              int64     `json:"moca_abstract"`
	MoCARecall                int64     `json:"moca_recall"`
	MoCARecallCueCat          int64     `json:"moca_recall_cue_cat"`
	MoCARecallCuechoice       int64     `json:"moca_recall_cue_choice"`
	MoCAOrient                int64     `json:"moca_orient"`
	MSDaySelfAssessQ1B        string    `json:"ms_day_self_assess_q1b"`
	MSDaySelfAssessQ2B        string    `json:"ms_day_self_assess_q2b"`
	MSDaySelfAssessQ3B        string    `json:"ms_day_self_assess_q3b"`
	MSDaySelfAssessQ4B        string    `json:"ms_day_self_assess_q4b"`
	MSDaySelfAssessQ5B        string    `json:"ms_day_self_assess_q5b"`
	MSDaySelfAssessQ6B        string    `json:"ms_day_self_assess_q6b"`
	MSDaySelfAssessQ7         string    `json:"ms_day_self_assess_q7"`
	MSDaySelfAssessQ8         string    `json:"ms_day_self_assess_q8"`
	MSDaySelfAssessQ9         string    `json:"ms_day_self_assess_q9"`
	MSDaySelfAssessQ10        int64     `json:"ms_day_self_assess_q10"`
	MSDaySelfAssessQ11        string    `json:"ms_day_self_assess_q11"`
	ContactMemoryProb         string    `json:"contact_memory_prob"`
	CERADTrial1               int       `json:"cerad_trial1"`
	CERADTrial2               string    `json:"cerad_trial2"`
	CERADTrial3               int       `json:"cerad_trial3"`
	CERADDelay                int       `json:"cerad_delay"`
	CERADRecog                int       `json:"cerad_recog"`
	MSDayMMSE                 int       `json:"ms_day_mmse"`

	LstMOCAYr     string   `json:"lstmocayr"`
	LstMOCAdat    string   `json:"lstmocadat"`
	LstMOCA       string   `json:"lstmoca"`
	LstMMSYr      int      `json:"lstmmsyr"`
	LstMMSdat     NullDate `json:"lstmmsdat" validate:"omitempty"`
	LstMMS        int64    `json:"lstmms"`
	LstDRSYr      int64    `json:"lstdrsyr"`
	LstDRS        int64    `json:"lstdrs"`
	LstCDRYr      int64    `json:"lstcdryr"`
	LstCDRdat     NullDate `json:"lstcdrdat" validate:"omitempty"`
	CDRGLOB       int64    `json:"cdrglob"`
	LstCOGSTATYr  int64    `json:"lstcogstatyr"`
	LstCOGSTATdat NullDate `json:"lstcogstatdat" validate:"omitempty"`
	LstCOGSTAT    int64    `json:"lstcogstat"`
	LstCOGMEMYr   int64    `json:"lstcogmemyr"`
	LstCOGMEMdat  NullDate `json:"lstcogmemdat" validate:"omitempty"`
	LstCOGMEM     int64    `json:"lstcogmem"`
	LstCOGLANYr   int64    `json:"lstcoglanyr"`
	LstCOGLANdat  NullDate `json:"lstcoglandat" validate:"omitempty"`
	LstCOGLAN     int64    `json:"lstcoglan"`
	LstCOGATTYr   int64    `json:"lstcogattyr"`
	LstCOGATTdat  NullDate `json:"lstcogattdat" validate:"omitempty"`
	LstCOGATT     int64    `json:"lstcogatt"`
	LstCOGEXYr    int64    `json:"lstcogexyr"`
	LstCOGEXdat   NullDate `json:"lstcogexdat" validate:"omitempty"`
	LstCOGEX      int64    `json:"lstcogex"`
	LstCOGVISYr   int64    `json:"lstcogvisyr"`
	LstCOGVISdat  NullDate `json:"lstcogvisdat" validate:"omitempty"`
	LstCOGVIS     int64    `json:"lstcogvis"`
	LstDXNYr      string   `json:"lstdxnyr"`
	LstDXNdat     string   `json:"lstdxndat"`
	LstDXN        string   `json:"lstdxn"`
	LstDxYr       int64    `json:"lstdxyr"`
	LstDXDAT      NullDate `json:"lstdxdat" validate:"omitempty"`
	MCIMEM        string   `json:"mcimem"`
	MCILAN        string   `json:"mcilan"`
	MCIATT        string   `json:"mciatt"`
	MCIEX         string   `json:"mciex"`
	MCIVIS        string   `json:"mcivis"`
}

type SubjectCognitiveAccessor interface {
	ReadByID(id int64) ([]SubjectCognitive, error)
	ReadAll() ([]SubjectCognitive, error)
	ReadRange(int64, int64) ([]SubjectCognitive, int64, error)
	Create(subjectCog SubjectCognitive) (int64, error)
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
