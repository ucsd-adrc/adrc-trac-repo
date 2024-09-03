package main

import (
	"encoding/json"
	"log"

	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
)

func main() {
	pgClient := db.InitializePGSqlClient(false)
	redcapClient := db.NewRedcapRecordsClient(pgClient)
	redcapRecords, err := redcapClient.IngestRecords()
	if err != nil {
		log.Fatal("error ingesting records:", err)
	}

	redcapJSON, _ := json.Marshal(redcapRecords)
	log.Println(string(redcapJSON))
}
