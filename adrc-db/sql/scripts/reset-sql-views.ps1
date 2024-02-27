# $exec = "$PSScriptRoot\run-query.ps1 -asAdmin"

# # Child views have to be created before creating their parent views
# # Note: I indented the views to make the hierarchy more explicit
# $sqlFilesToExecute = @(
#     # child views for qry_scheduling_beata
#     # "80_view_qry_scheduling_beata.sql",
#         "80_view_qry_last_sched_visit.sql",

#             "80_view_qry_last_visit_neuropsych_data.sql",
#                    "80_view_qry_last_visit_neuropsych.sql",

#             "80_view_qry_last_visit_neuro_data.sql",
#                     "80_view_qry_last_visit_neuro.sql",

#             "80_view_qry_last_sched_visit_nursing_data.sql",
#                 "80_view_qry_last_sched_visit_nursing.sql",

#             # staff names is referenced in any file above ending with _data
#             "80_view_qry_tbl_visits_with_staff_names.sql"
        
# )

# # Get the count of SQL files to execute
# $count = $sqlFilesToExecute.Count

# [array]::Reverse($sqlFilesToExecute)

# # $sqlFilesToExecute // this prints the array

# # Iterate through the array in reverse order
# foreach ($item in $sqlFilesToExecute) {
#     # Your code for each item goes here
#     Write-Host $item
#     Invoke-Expression "$exec -file $PSScriptRoot\..\init\views\$($item)"

# }

