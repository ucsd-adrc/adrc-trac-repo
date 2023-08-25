package domain

import "net/http"

type ResponseRenderer interface {
	Render(http.ResponseWriter, *http.Request) error
}
