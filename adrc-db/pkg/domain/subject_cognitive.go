package domain

import (
	"time"

	"github.com/go-chi/render"
)

type SubjectCognitive struct {
	ID                        					int64     	`json:"id" validate:"isdefault"`
	CreateDate                					time.Time 	`json:"create_date" validate:"omitempty"`
	CreateBy                  					NullString  `json:"create_by" validate:"omitempty"`
    Subject_id                                  int64       `tbl:"tbl_subject_screen" json:"subject_id" validate:"required"`
	Contact_memory_prob_onset_yr                NullString  `tbl:"tbl_subject_screen" json:"contact_memory_prob_onset_yr"`
    Contact_dx                                  NullString	`tbl:"tbl_subject_screen" json:"contact_dx"`
    Contact_diagnosis_date                      NullString	`tbl:"tbl_subject_screen" json:"contact_diagnosis_date"`
    Contact_dx_source                           NullString	`tbl:"tbl_subject_screen" json:"contact_dx_source"`
    Ms_brainscan                                NullString	`tbl:"tbl_subject_screen" json:"ms_brainscan"`
    Ms_brainscan_type                           NullString	`tbl:"tbl_subject_screen" json:"ms_brainscan_type"`
    Ms_brainscan_date                           NullString	`tbl:"tbl_subject_screen" json:"ms_brainscan_date"`
    Cont_memprob_desc                           NullString	`tbl:"tbl_subject_screen" json:"cont_memprob_desc"`
    Mmse                                        NullInt64	`tbl:"tbl_subject" json:"mmse"`
    Mmse_date                                   NullDate	`tbl:"tbl_subject" json:"mmse_date"`
    Mmse_comment                                NullString	`tbl:"tbl_subject" json:"mmse_comment"`
    Moca                                        NullInt64	`tbl:"tbl_subject_screen" json:"moca"`
    Moca_date                                   NullDate	`tbl:"tbl_subject_screen" json:"moca_date"`
    Moca_comment                                NullString	`tbl:"tbl_subject_screen" json:"moca_comment"`
    Drs                                         NullInt64	`tbl:"tbl_subject_screen" json:"drs"`
    Drs_date                                    NullDate	`tbl:"tbl_subject_screen" json:"drs_date"`
    Drs_comment                                 NullString	`tbl:"tbl_subject_screen" json:"drs_comment"`
    Ms_day_date                                 NullString	`tbl:"tbl_subject_screen" json:"ms_day_date"`
    Ms_day_category                             NullString	`tbl:"tbl_subject_screen" json:"ms_day_category"`
    Ms_day_wms_r_immediate_recall_a             NullString	`tbl:"tbl_subject_screen" json:"ms_day_wms_r_immediate_recall_a"`
    Ms_day_wms_r_delayed_recall_a               NullString	`tbl:"tbl_subject_screen" json:"ms_day_wms_r_delayed_recall_a"`
    Moca_visual                                 NullInt64	`tbl:"tbl_subject_screen" json:"moca_visual"`
    Moca_naming                                 NullInt64	`tbl:"tbl_subject_screen" json:"moca_naming"`
    Moca_digit                                  NullInt64	`tbl:"tbl_subject_screen" json:"moca_digit"`
    Moca_vigilance                              NullInt64	`tbl:"tbl_subject_screen" json:"moca_vigilance"`
    Moca_subtract                               NullInt64	`tbl:"tbl_subject_screen" json:"moca_subtract"`
    Moca_repetition                             NullInt64	`tbl:"tbl_subject_screen" json:"moca_repetition"`
    Moca_fluency                                NullInt64	`tbl:"tbl_subject_screen" json:"moca_fluency"`
    Moca_abstract                               NullInt64	`tbl:"tbl_subject_screen" json:"moca_abstract"`
    Moca_recall                                 NullInt64	`tbl:"tbl_subject_screen" json:"moca_recall"`
    Moca_recall_cue_cat                         NullInt64	`tbl:"tbl_subject_screen" json:"moca_recall_cue_cat"`
    Moca_recall_cue_choice                      NullInt64	`tbl:"tbl_subject_screen" json:"moca_recall_cue_choice"`
    Moca_orient                                 NullInt64	`tbl:"tbl_subject_screen" json:"moca_orient"`
    Ms_day_self_assess_q1b                      NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q1b"`
    Ms_day_self_assess_q2b                      NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q2b"`
    Ms_day_self_assess_q3b                      NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q3b"`
    Ms_day_self_assess_q4b                      NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q4b"`
    Ms_day_self_assess_q5b                      NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q5b"`
    Ms_day_self_assess_q6b                      NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q6b"`
    Ms_day_self_assess_q7                       NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q7"`
    Ms_day_self_assess_q8                       NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q8"`
    Ms_day_self_assess_q9                       NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q9"`
    Ms_day_self_assess_q10                      NullInt64	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q10"`
    Ms_day_self_assess_q11                      NullString	`tbl:"tbl_subject_screen" json:"ms_day_self_assess_q11"`
    Contact_memory_prob                         NullString	`tbl:"tbl_subject_screen" json:"contact_memory_prob"`
    Cerad_trial1                                NullInt64	`tbl:"tbl_subject_screen" json:"cerad_trial1"`
    Cerad_trial2                                NullString	`tbl:"tbl_subject_screen" json:"cerad_trial2"`
    Cerad_trial3                                NullInt64	`tbl:"tbl_subject_screen" json:"cerad_trial3"`
    Cerad_delay                                 NullInt64	`tbl:"tbl_subject_screen" json:"cerad_delay"`
    Cerad_recog                                 NullInt64	`tbl:"tbl_subject_screen" json:"cerad_recog"`
    Ms_day_mmse                                 NullInt64	`tbl:"tbl_subject_screen" json:"ms_day_mmse"`
    Lst_moca_yr                                 NullString	`tbl:"tbl_subject" json:"lst_moca_yr"`
    Lst_moca_dat                                NullString	`tbl:"tbl_subject" json:"lst_moca_dat"`
    Lst_moca                                    NullString	`tbl:"tbl_subject" json:"lst_moca"`
    Lst_mms_yr                                  NullInt64	`tbl:"tbl_subject" json:"lst_mms_yr"`
    Lst_mms_dat                                 NullDate	`tbl:"tbl_subject" json:"lst_mms_dat"`
    Lst_mms                                     NullInt64	`tbl:"tbl_subject" json:"lst_mms"`
    Lst_drs_yr                                  NullInt64	`tbl:"tbl_subject" json:"lst_drs_yr"`
    Lst_drs_dat                                 NullDate	`tbl:"tbl_subject" json:"lst_drs_dat"`
    Lst_drs                                     NullInt64	`tbl:"tbl_subject" json:"lst_drs"`
    Lst_cdr_yr                                  NullInt64	`tbl:"tbl_subject" json:"lst_cdr_yr"`
    Lst_cdr_dat                                 NullDate	`tbl:"tbl_subject" json:"lst_cdr_dat"`
    Cdrglob                                     NullInt64	`tbl:"tbl_subject" json:"cdrglob"`
    Lst_cog_stat_yr                             NullInt64	`tbl:"tbl_subject" json:"lst_cog_stat_yr"`
    Lst_cog_stat_dat                            NullDate	`tbl:"tbl_subject" json:"lst_cog_stat_dat"`
    Lst_cog_stat                                NullInt64	`tbl:"tbl_subject" json:"lst_cog_stat"`
    Lst_cog_mem_yr                              NullInt64	`tbl:"tbl_subject" json:"lst_cog_mem_yr"`
    Lst_cog_mem_dat                             NullDate	`tbl:"tbl_subject" json:"lst_cog_mem_dat"`
    Lst_cog_mem                                 NullInt64	`tbl:"tbl_subject" json:"lst_cog_mem"`
    Lst_cog_lan_yr                              NullInt64	`tbl:"tbl_subject" json:"lst_cog_lan_yr"`
    Lst_cog_lan_dat                             NullDate	`tbl:"tbl_subject" json:"lst_cog_lan_dat"`
    Lst_cog_lan                                 NullInt64	`tbl:"tbl_subject" json:"lst_cog_lan"`
    Lst_cog_att_yr                              NullInt64	`tbl:"tbl_subject" json:"lst_cog_att_yr"`
    Lst_cog_att_dat                             NullDate	`tbl:"tbl_subject" json:"lst_cog_att_dat"`
    Lst_cog_att                                 NullInt64	`tbl:"tbl_subject" json:"lst_cog_att"`
    Lst_cog_ex_yr                               NullInt64	`tbl:"tbl_subject" json:"lst_cog_ex_yr"`
    Lst_cog_ex_dat                              NullDate	`tbl:"tbl_subject" json:"lst_cog_ex_dat"`
    Lst_cog_ex                                  NullInt64	`tbl:"tbl_subject" json:"lst_cog_ex"`
    Lst_cog_vis_yr                              NullInt64	`tbl:"tbl_subject" json:"lst_cog_vis_yr"`
    Lst_cog_vis_dat                             NullDate	`tbl:"tbl_subject" json:"lst_cog_vis_dat"`
    Lst_cog_vis                                 NullInt64	`tbl:"tbl_subject" json:"lst_cog_vis"`
    Lst_dxn_yr                                  NullString	`tbl:"tbl_subject" json:"lst_dxn_yr"`
    Lst_dxn_dat                                 NullString	`tbl:"tbl_subject" json:"lst_dxn_dat"`
    Lst_dxn                                     NullString	`tbl:"tbl_subject" json:"lst_dxn"`
    Lst_dx_yr                                   NullInt64	`tbl:"tbl_subject" json:"lst_dx_yr"`
    Lst_dx_dat                                  NullDate	`tbl:"tbl_subject" json:"lst_dx_dat"`
    Mcimem                                      NullString	`tbl:"tbl_subject" json:"mcimem"`
    Mcilan                                      NullString	`tbl:"tbl_subject" json:"mcilan"`
    Mciatt                                      NullString	`tbl:"tbl_subject" json:"mciatt"`
    Mciex                                       NullString	`tbl:"tbl_subject" json:"mciex"`
    Mcivis                                      NullString	`tbl:"tbl_subject" json:"mcivis"`
}

type SubjectCognitiveAccessor interface {
	ReadByID(id int64) ([]SubjectCognitive, error)
	ReadAll() ([]SubjectCognitive, error)
	ReadRange(int64, int64) ([]SubjectCognitive, int64, error)
	Create(subjectCog SubjectCognitive) (int64, error)
    Update(id int64, subjectCognitive SubjectCognitive, fields []string) (SubjectCognitive, error)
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
