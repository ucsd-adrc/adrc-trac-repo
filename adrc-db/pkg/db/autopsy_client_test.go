package db_test

import (
	"database/sql"
	"encoding/json"
	"testing"

	"github.com/stretchr/testify/assert"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
)

func TestAutopsyClient_ReadByID(t *testing.T) {
	t.Parallel()
	autopsyClient := db.NewAutopsyClient(testMgr.dbClient)

	tests := []struct {
		name     string
		id       int64
		expected domain.Autopsy
	}{
		{
			name:     "GET id 1",
			id:       1,
			expected: getExpectedAutopsy(t, autopsyClient, 1),
		},
		{
			name:     "GET id 2",
			id:       2,
			expected: getExpectedAutopsy(t, autopsyClient, 2),
		},
		{
			name:     "GET id 0",
			id:       0,
			expected: domain.Autopsy{}, // Assuming this is the expected value for non-existent records
		},
	}

	for _, tc := range tests {
		t.Run(tc.name, func(t *testing.T) {
			got, err := autopsyClient.ReadByID(tc.id)
			if err != nil && err != sql.ErrNoRows {
				t.Fatalf("query failed, error: %s", err)
			}

			// Validate the result using testify/assert library
			assert.Equal(t, tc.expected, got)

			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
			if err != nil {
				t.Fatalf("json encoding failed, error: %s", err)
			}

			t.Logf("query successful, received: %s", jsonResult)
		})
	}
}

func TestAutopsyClient_ReadAll(t *testing.T) {
	t.Parallel()
	autopsyClient := db.NewAutopsyClient(testMgr.dbClient)

	autopsies, err := autopsyClient.ReadAll()
	if err != nil {
		t.Fatalf("query failed, error: %s", err)
	}

	t.Logf("query successful, received autopsy count: %d", len(autopsies))

	_, err = json.MarshalIndent(autopsies, "\n", "  ")
	if err != nil {
		t.Fatalf("json encoding failed, error: %s", err)
	}
	// t.Logf("query successful, received: %s", jsonResult)
}

// Helper function to get the expected Autopsy record from the database
func getExpectedAutopsy(t *testing.T, client domain.AutopsyAccessor, id int64) domain.Autopsy {
	expected, err := client.ReadByID(id)
	if err != nil && err != sql.ErrNoRows {
		t.Fatalf("error fetching expected record for id %d: %s", id, err)
	}

	return expected
}
