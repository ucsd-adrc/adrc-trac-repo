# ADRC-DB Service

Handles DB and API setup

## Requirements

Technically, all you need is docker to run the service

- Docker Desktop
- Go 1.21├─
- MySQL

## Project Structure

```
├── cmd
├── vendor
├── pkg
|   ├─ api
|   ├─ db
|   ├─ domain
|   └─ msclient
|
└── sql
    ├─ init
    ├─ payloads
    ├─ queries
    └─ scripts
```

### GO

#### cmd

Main entry point of project. Very minimal, calls on utility functions from other
internal packages to set up MySQL driver, data validaters, json parser, and
route handling for API.

#### vendor

Local copy of dependencies kept here.

Rationale for keeping one can read up on in [this SO post][1]. For the purposes
of this project:

- slightly speeds up the Docker image generation
- keeps the localhost fully offline/localhost only

#### pkg

![](../images/2023-10-03-22-20-31.png)

The above is a demo of the related Go internal packages and how they interact
with eachother, the incoming http requests, and the MySQL database.

### MySQL

[1]: https://stackoverflow.com/questions/68544611/what-is-the-purpose-of-go-mod-vendor-command
