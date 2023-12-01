package db_test

// import (
// 	"database/sql"
// 	"encoding/json"
// 	"fmt"
// 	"testing"
// 	"time"

// 	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/db"
// 	"gitlab.com/sdsc-rds/client-repos/adrc/pkg/domain"
// )

// func TestRecruitmentInfoClient_ReadByID(t *testing.T) {
// 	t.Parallel()
// 	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)

// 	tests := []struct {
// 		name string
// 		id   int64
// 	}{
// 		{
// 			name: "GET id 1",
// 			id:   1,
// 		},
// 		{
// 			name: "GET id 2",
// 			id:   2,
// 		},
// 		{
// 			name: "GET id 0",
// 			id:   0,
// 		},
// 	}

// 	for _, tc := range tests {
// 		t.Run(tc.name, func(t *testing.T) {
// 			got, err := recruitmentInfoClient.ReadByID(tc.id)
// 			if err != nil && err != sql.ErrNoRows {
// 				t.Fatalf("query failed, error: %s", err)
// 			}

// 			jsonResult, err := json.MarshalIndent(got, "\n", "  ")
// 			if err != nil {
// 				t.Fatalf("json encoding failed, error: %s", err)
// 			}

// 			if tc.id != 0 && got.ID != tc.id {
// 				t.Fatalf("Expected %d, received: %d", tc.id, got.ID)
// 			}

// 			t.Logf("query sucessful, received: %s", jsonResult)
// 		})
// 	}
// }

// func TestRecruitmentInfoClient_ReadAll(t *testing.T) {
// 	t.Parallel()
// 	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)

// 	recruitmentInfos, err := recruitmentInfoClient.ReadAll()
// 	if err != nil {
// 		t.Fatalf("query failed, error: %s", err)
// 	}

// 	_, err = json.MarshalIndent(recruitmentInfos, "\n", "  ")
// 	if err != nil {
// 		t.Fatalf("json encoding failed, error: %s", err)
// 	}

// 	if len(recruitmentInfos) == 0 {
// 		t.Fatalf("received no results from query")
// 	}
// 	// t.Logf("query sucessful, received: %s", jsonResult)

// }

// func TestRecruitmentInfoClient_ReadRange(t *testing.T) {
// 	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)
// 	createBy := "test_RecruitmentInfoClientCreate"
// 	if err := recruitmentInfoClient.DeleteAll(); err != nil {
// 		t.Fatalf("encountered error while clearing table first, err: %s", err)
// 	}

// 	for i := 0; i < 20; i++ {
// 		_, err := recruitmentInfoClient.Create(domain.RecruitmentInfo{
// 			CreateBy:  createBy,
// 			FirstName: fmt.Sprintf("%d", i),
// 			LastName:  "",
// 		})
// 		if err != nil {
// 			t.Fatalf("encountered error while initializing table with recruitmentInfos (%02d/20): %s", i, err)
// 		}
// 	}

// 	var wantTotal int64
// 	if err := testMgr.dbClient.DB().Get(&wantTotal, "SELECT COUNT(ID) FROM tbl_recruitmentInfo;"); err != nil {
// 		t.Fatalf("encountered error while checking total number of entries in table")
// 	}

// 	finalKey := 0
// 	if err := testMgr.dbClient.DB().Get(&finalKey, "SELECT id FROM tbl_recruitmentInfo ORDER BY id DESC limit 1;"); err != nil {
// 		t.Fatalf("encountered error while checking id for final entry")
// 	}

// 	tests := []struct {
// 		name            string
// 		offset          int64
// 		limit           int64
// 		wantLastEvalKey int64
// 		wantErr         bool
// 	}{
// 		{
// 			name:            "Get whole table",
// 			offset:          0,
// 			limit:           0,
// 			wantLastEvalKey: int64(finalKey),
// 			wantErr:         false,
// 		},
// 		{
// 			name:            "Page 1-10",
// 			offset:          0,
// 			limit:           10,
// 			wantLastEvalKey: 10,
// 			wantErr:         false,
// 		},
// 		{
// 			name:            "Page 10-20",
// 			offset:          10,
// 			limit:           10,
// 			wantLastEvalKey: 20,
// 			wantErr:         false,
// 		},
// 		{
// 			name:            "Page 10-...",
// 			offset:          10,
// 			limit:           0,
// 			wantLastEvalKey: int64(finalKey),
// 			wantErr:         false,
// 		},
// 		{
// 			name:            "Limit > total (whole table)",
// 			offset:          0,
// 			limit:           wantTotal + 1,
// 			wantLastEvalKey: int64(finalKey),
// 			wantErr:         false,
// 		},
// 		{
// 			name:            "Offset (-1) treated as (0)",
// 			offset:          -1,
// 			limit:           10,
// 			wantLastEvalKey: 10,
// 			wantErr:         false,
// 		},
// 		{
// 			name:            "Invalid limit (-1)",
// 			offset:          0,
// 			limit:           -1,
// 			wantLastEvalKey: 0,
// 			wantErr:         true,
// 		},
// 	}

// 	for _, tc := range tests {
// 		t.Run(tc.name, func(t *testing.T) {
// 			recruitmentInfos, total, err := recruitmentInfoClient.ReadRange(tc.offset, tc.limit)

// 			var lastEvalKey int64
// 			receivedLen := len(recruitmentInfos)
// 			if receivedLen != 0 {
// 				lastEvalKey = recruitmentInfos[len(recruitmentInfos)-1].ID
// 			}
// 			// check if error is expected
// 			if (err != nil) != tc.wantErr {
// 				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
// 				return
// 			}

// 			if total != wantTotal {
// 				t.Errorf("expected total entries to be %d, got: %d", wantTotal, total)
// 			}

// 			wantLen := total
// 			if tc.limit != 0 {
// 				wantLen = min(tc.limit, total-tc.offset)
// 			}
// 			if tc.limit < 0 {
// 				wantLen = 0
// 			}
// 			if int64(receivedLen) != wantLen {
// 				t.Errorf("expected to receive %d entries, got: %d", wantLen, receivedLen)
// 			}

// 			if lastEvalKey != tc.wantLastEvalKey {
// 				t.Errorf("expected last eval key %d, got: %d", tc.wantLastEvalKey, lastEvalKey)
// 			}
// 		})
// 	}
// }

// func TestRecruitmentInfoClient_Create(t *testing.T) {
// 	createBy := "test_RecruitmentInfoClientCreate"
// 	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)
// 	if err := recruitmentInfoClient.DeleteAll(); err != nil {
// 		t.Fatalf("encountered error while clearing table first, err: %s", err)
// 	}

// 	tests := []struct {
// 		name            string
// 		recruitmentInfo domain.RecruitmentInfo
// 		wantId          int64
// 		wantErr         bool
// 	}{
// 		{
// 			name: "Jane Doe (RegtryId:1, CreateDate: 06-20-20 Local)",
// 			recruitmentInfo: domain.RecruitmentInfo{
// 				CreateDate: time.Date(2020, 06, 20, 14, 15, 20, 0, time.Local),
// 				CreateBy:   createBy,
// 				RegtryId:   1,
// 				FirstName:  "Jane",
// 				LastName:   "Doe",
// 			},
// 			wantId:  1,
// 			wantErr: false,
// 		},
// 		{
// 			name: "John Doe ()",
// 			recruitmentInfo: domain.RecruitmentInfo{
// 				CreateBy:  createBy,
// 				FirstName: "John",
// 				LastName:  "Doe",
// 			},
// 			wantId:  2,
// 			wantErr: false,
// 		},
// 		{
// 			name: "Jamie Doe (RegtryId:2)",
// 			recruitmentInfo: domain.RecruitmentInfo{
// 				CreateBy:  createBy,
// 				RegtryId:  2,
// 				FirstName: "Jamie",
// 				LastName:  "Doe",
// 			},
// 			wantId:  3,
// 			wantErr: false,
// 		},
// 		// {
// 		// 	name: "invalid RegtryId value (0)",
// 		// 	recruitmentInfo: domain.RecruitmentInfo{
// 		// 		CreateBy:  createBy,
// 		// 		RegtryId:  0,
// 		// 		FirstName: "Jeremy",
// 		// 		LastName:  "Doe",
// 		// 	},
// 		// 	wantId:  -1,
// 		// 	wantErr: true,
// 		// },
// 		{
// 			name: "duplicate unique RegtryId",
// 			recruitmentInfo: domain.RecruitmentInfo{
// 				CreateBy:  createBy,
// 				RegtryId:  1,
// 				FirstName: "Jacob",
// 				LastName:  "Doe",
// 			},
// 			wantId:  -1,
// 			wantErr: true,
// 		},
// 		{
// 			name: "duplicate unique field combo: (FirstName,LastName)",
// 			recruitmentInfo: domain.RecruitmentInfo{
// 				CreateBy:  createBy,
// 				FirstName: "Jane",
// 				LastName:  "Doe",
// 			},
// 			wantId:  -1,
// 			wantErr: true,
// 		},
// 	}
// 	for _, tc := range tests {
// 		t.Run(tc.name, func(t *testing.T) {
// 			got, err := recruitmentInfoClient.Create(tc.recruitmentInfo)
// 			if (err != nil) != tc.wantErr {
// 				t.Errorf("expected error: %t, got: %s", tc.wantErr, err)
// 				return
// 			}
// 			if got != tc.wantId {
// 				t.Errorf("expected: %v, got: %v", tc.wantId, got)
// 			}
// 		})
// 	}
// }

// func TestRecruitmentInfoClient_DeleteByID(t *testing.T) {
// 	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)

// 	tests := []struct {
// 		name string
// 		id   int64
// 	}{
// 		{
// 			name: "valid (id=-1)",
// 			id:   -1,
// 		},
// 		{
// 			name: "valid (id=0)",
// 			id:   0,
// 		},
// 		{
// 			name: "valid (id=1)",
// 			id:   1,
// 		},
// 	}

// 	for _, tc := range tests {
// 		t.Run(tc.name, func(t *testing.T) {
// 			err := recruitmentInfoClient.DeleteByID(tc.id)
// 			if err != nil {
// 				t.Fatalf("query failed, error: %s", err)
// 			}

// 			t.Logf("sucessfully deleted by ID %d", tc.id)
// 		})
// 	}
// }

// func TestRecruitmentInfoClient_DeleteAll(t *testing.T) {
// 	recruitmentInfoClient := db.NewRecruitmentInfoClient(testMgr.dbClient)

// 	err := recruitmentInfoClient.DeleteAll()
// 	if err != nil {
// 		t.Fatalf("query failed, error: %s", err)
// 	}
// }
