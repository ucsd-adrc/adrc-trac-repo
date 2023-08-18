/*
Package domain defines all major types and interfaces needed to model the
ADRC-DB services

The "Service" interfaces main goals are to abstract interactions with the
underlying database. "X"Service is defined under "X".go (e.g. DBService
is found under the db.go file). A brief overview of the interfaces include:
- DBService: 		Lowest level interface to the underlying database
- SubjectService: 	Interace into the subjects table
*/
package domain
