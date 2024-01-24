package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectCognitive struct {
	ID                        					int64     	`json:"id" validate:"isdefault"`
	CreateDate                					time.Time 	`json:"create_date" validate:"omitempty"`
	CreateBy                  					string    	`json:"create_by" validate:"required"`
	Contact_memory_prob_onset_yr                string		`json:"contact_memory_prob_onset_yr"`
    Contact_dx                                  string		`json:"contact_dx"`
    Contact_diagnosis_date                      string		`json:"contact_diagnosis_date"`
    Contact_dx_source                           string		`json:"contact_dx_source"`
    Ms_brainscan                                string		`json:"ms_brainscan"`
    Ms_brainscan_type                           string		`json:"ms_brainscan_type"`
    Ms_brainscan_date                           string		`json:"ms_brainscan_date"`
    Cont_memprob_desc                           string		`json:"cont_memprob_desc"`
    Mmse                                        int64		`json:"mmse"`
    Mmse_date                                   time.Time	`json:"mmse_date"`
    Mmse_comment                                string		`json:"mmse_comment"`
    Moca                                        int64		`json:"moca"`
    Moca_date                                   time.Time	`json:"moca_date"`
    Moca_comment                                string		`json:"moca_comment"`
    Drs                                         int64		`json:"drs"`
    Drs_date                                    time.Time	`json:"drs_date"`
    Drs_comment                                 string		`json:"drs_comment"`
    Ms_day_date                                 string		`json:"ms_day_date"`
    Ms_day_category                             string		`json:"ms_day_category"`
    Ms_day_wms_r_immediate_recall_a             string		`json:"ms_day_wms_r_immediate_recall_a"`
    Ms_day_wms_r_delayed_recall_a               string		`json:"ms_day_wms_r_delayed_recall_a"`
    Moca_visual                                 int64		`json:"moca_visual"`
    Moca_naming                                 int64		`json:"moca_naming"`
    Moca_digit                                  int64		`json:"moca_digit"`
    Moca_vigilance                              int64		`json:"moca_vigilance"`
    Moca_subtract                               int64		`json:"moca_subtract"`
    Moca_repetition                             int64		`json:"moca_repetition"`
    Moca_fluency                                int64		`json:"moca_fluency"`
    Moca_abstract                               int64		`json:"moca_abstract"`
    Moca_recall                                 int64		`json:"moca_recall"`
    Moca_recall_cue_cat                         int64		`json:"moca_recall_cue_cat"`
    Moca_recall_cue_choice                      int64		`json:"moca_recall_cue_choice"`
    Moca_orient                                 int64		`json:"moca_orient"`
    Ms_day_self_assess_q1b                      string		`json:"ms_day_self_assess_q1b"`
    Ms_day_self_assess_q2b                      string		`json:"ms_day_self_assess_q2b"`
    Ms_day_self_assess_q3b                      string		`json:"ms_day_self_assess_q3b"`
    Ms_day_self_assess_q4b                      string		`json:"ms_day_self_assess_q4b"`
    Ms_day_self_assess_q5b                      string		`json:"ms_day_self_assess_q5b"`
    Ms_day_self_assess_q6b                      string		`json:"ms_day_self_assess_q6b"`
    Ms_day_self_assess_q7                       string		`json:"ms_day_self_assess_q7"`
    Ms_day_self_assess_q8                       string		`json:"ms_day_self_assess_q8"`
    Ms_day_self_assess_q9                       string		`json:"ms_day_self_assess_q9"`
    Ms_day_self_assess_q10                      int64		`json:"ms_day_self_assess_q10"`
    Ms_day_self_assess_q11                      string		`json:"ms_day_self_assess_q11"`
    Contact_memory_prob                         string		`json:"contact_memory_prob"`
    Cerad_trial1                                int64		`json:"cerad_trial1"`
    Cerad_trial2                                string		`json:"cerad_trial2"`
    Cerad_trial3                                int64		`json:"cerad_trial3"`
    Cerad_delay                                 int64		`json:"cerad_delay"`
    Cerad_recog                                 int64		`json:"cerad_recog"`
    Ms_day_mmse                                 int64		`json:"ms_day_mmse"`
    Lst_moca_yr                                 string		`json:"lst_moca_yr"`
    Lst_moca_dat                                string		`json:"lst_moca_dat"`
    Lst_moca                                    string		`json:"lst_moca"`
    Lst_mms_yr                                  int64		`json:"lst_mms_yr"`
    Lst_mms_dat                                 time.Time	`json:"lst_mms_dat"`
    Lst_mms                                     int64		`json:"lst_mms"`
    Lst_drs_yr                                  int64		`json:"lst_drs_yr"`
    Lst_drs_dat                                 time.Time	`json:"lst_drs_dat"`
    Lst_drs                                     int64		`json:"lst_drs"`
    Lst_cdr_yr                                  int64		`json:"lst_cdr_yr"`
    Lst_cdr_dat                                 time.Time	`json:"lst_cdr_dat"`
    Cdrglob                                     int64		`json:"cdrglob"`
    Lst_cog_stat_yr                             int64		`json:"lst_cog_stat_yr"`
    Lst_cog_stat_dat                            time.Time	`json:"lst_cog_stat_dat"`
    Lst_cog_stat                                int64		`json:"lst_cog_stat"`
    Lst_cog_mem_yr                              int64		`json:"lst_cog_mem_yr"`
    Lst_cog_mem_dat                             time.Time	`json:"lst_cog_mem_dat"`
    Lst_cog_mem                                 int64		`json:"lst_cog_mem"`
    Lst_cog_lan_yr                              int64		`json:"lst_cog_lan_yr"`
    Lst_cog_lan_dat                             time.Time	`json:"lst_cog_lan_dat"`
    Lst_cog_lan                                 int64		`json:"lst_cog_lan"`
    Lst_cog_att_yr                              int64		`json:"lst_cog_att_yr"`
    Lst_cog_att_dat                             time.Time	`json:"lst_cog_att_dat"`
    Lst_cog_att                                 int64		`json:"lst_cog_att"`
    Lst_cog_ex_yr                               int64		`json:"lst_cog_ex_yr"`
    Lst_cog_ex_dat                              time.Time	`json:"lst_cog_ex_dat"`
    Lst_cog_ex                                  int64		`json:"lst_cog_ex"`
    Lst_cog_vis_yr                              int64		`json:"lst_cog_vis_yr"`
    Lst_cog_vis_dat                             time.Time	`json:"lst_cog_vis_dat"`
    Lst_cog_vis                                 int64		`json:"lst_cog_vis"`
    Lst_dxn_yr                                  string		`json:"lst_dxn_yr"`
    Lst_dxn_dat                                 string		`json:"lst_dxn_dat"`
    Lst_dxn                                     string		`json:"lst_dxn"`
    Lst_dx_yr                                   int64		`json:"lst_dx_yr"`
    Lst_dx_dat                                  time.Time	`json:"lst_dx_dat"`
    Mcimem                                      string		`json:"mcimem"`
    Mcilan                                      string		`json:"mcilan"`
    Mciatt                                      string		`json:"mciatt"`
    Mciex                                       string		`json:"mciex"`
    Mcivis                                      string		`json:"mcivis"`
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
