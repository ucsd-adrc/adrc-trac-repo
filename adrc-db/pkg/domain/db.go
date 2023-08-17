package domain

type DBService interface {
	Ping() error
	Close()
	DeleteByID(id int64, tablename string) error
}
