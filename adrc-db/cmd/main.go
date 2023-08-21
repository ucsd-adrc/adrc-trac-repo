package main

import (
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/api"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func main() {
	msClient := db.InitializeMySqlClient()
	validate := api.InitializeValidator()
	api.InitializeRouter(msClient, validate)
}
