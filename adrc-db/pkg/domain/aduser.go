package domain

import "github.com/go-chi/render"

type Aduser struct {
	Aduser       string     `json:"aduser" validate:"isdefault"`
	Authlevel    NullString `json:"auth_level"`
	AuthProtoIds []int64    `json:"authorized_protocol_ids"`
}

type AduserAccessor interface {
	ReadByAduser(username string) (Aduser, error)
}

func GetAduserRenderer(adusers []Aduser) render.Renderer {
	return &getRenderer[Aduser]{
		Data:           adusers,
		HTTPStatusCode: 200,
	}
}
