# ADRC-DB Service

Handles DB and API setup

## Requirements

Technically, all you need is docker to run the service, but you'll need Go
if you plan to develop and want linting services + be able to test.

> well technically, you could also use a docker container for that too but it'll be slower

- Docker Desktop
- Go 1.21
- PostgreSQL 16.0

For Storage, the Docker images should take up around:

- 814MB for golang:1.21
- 417MB for postgres:16.0
- 9.78MB for adrc-db-api (project build)

Images should around 1.36GB total.

Please see official install sites for info on System Requirements for
Docker Desktop and Go

## Project Structure

```
├── cmd
├── vendor
├── pkg
|   ├─ domain
|   ├─ msclient
|   ├─ db
|   └─ api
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
internal packages to set up PostgreSQL driver, data validaters, json parser, and
route handling for API.

#### vendor

Local copy of dependencies kept here.

Rationale for keeping one can read up on in [this SO post][1]. For the purposes
of this project:

- slightly speeds up the Docker image generation
- keeps the localhost fully offline/localhost only

#### pkg

Like a "src" folder. All the app source code is kept here, within various
packages.

<details>
<summary>
<b>domain</b> type, interface, and struct definitions kept here
</summary>

- struct definitions for data types that will be used to interpret the values stored within the database.
- interface definitions. Mainly "Accessor" definitions that describe methods for interacting with the database that a implementation ("client") would need to support.

  > db.go contains a generic "DBAccessor" interface that is only implemented by a PostgreSQLClient struct (we don't use any other types of databases).

- utility custom structs including

  - custom data types for proper DB driver and JSON parsing
  - renders for various http methods, implementing render.Renderer (library for rendering http responses)
  </details>

<details>
<summary>
<b>msclient</b> defines a PostgreSQL "client" implementation for the "DBAcessor" interface
</summary>

> Note: the reflect Mapper stuff is for using a custom "json" struct tag

</details>

<details>
<summary>
<b>db</b> defines "client" structs implementing various "Accessor" interfaces
</summary>

- tests for each "client" are written, testing each method implemented w/ test db

  > db_test package is "outside" the db package. Read [this SO post][2] for what this implies.

- utility function for programatically generating certain queries
- utility function for initializing a PostgreSQL client used by **cmd** and main_test
</details>

<details>
<summary>
<b>api</b> defines "handler" structs for each endpoint in the API
</summary>

> http handler for each supported method are defined, delegating to appropriate "client" method
> Create (POST), Read (GET), Update (PATCH), Delete (DELETE)

- errors are handled to render an appropriate error message (e.g. 4XX req issue, 5XX internal issue)

- tests for each "handler" are written, testing each method handled w/ test db client

  > simiarly, api_test is "outside" the db package. Read [above SO post][2] for what this implies.

- utility function for parsing POST/PATCH payloads handled here (read internal docs for more info)
- utility function for handling validator (using external library)
- utility function for initializing an HTTP listener to handle incoming requests defined.
</details>

</br>

![](../images/adrc-db%20services%20overview.svg)

The above is a demo of the related Go internal packages and how they interact
with eachother, the incoming http requests, and the PostgreSQL database.

This demo exclusively looks GET Subject(s) using the:

- API: "/subject" endpoint
- DB: tbl_subject table

A visual overview of

- clients implementing accesors to provide an interface for DB interactions
- handlers parsing requests, interacting w/ the client, and rendering responses

### PostgreSQL

TODO: fill out

## Docker

TODO: fill out

[1]: https://stackoverflow.com/questions/68544611/what-is-the-purpose-of-go-mod-vendor-command
[2]: https://stackoverflow.com/questions/19998250/proper-package-naming-for-testing-with-the-go-language

## Linting and Formatting SQL Files
There are 2 services in the `docker-compose.yml` file called: `sql-lint` and `sql-fix`.

The `sql-lint` service will run `sqlfluff` on all of the SQL files (excluding dump files).

`sqlfluff` will print out any possible errors (includes styling) in the SQL file that need to be fixed. Use this tool to ensure that
the you write SQL with the corrct syntax.

`sql-fix` will attempt for fix any autofixable errors found by `sqlfluff`. Both services use `sqlfluff`.

NOTE: After running, `sql-fix`, please run `sql-lint` again to ensure that the errors are gone. You have need to
manually fix the files if they are not autofixable

### How to Run

For `sql-lint`

```bash
docker compose run --rm sql-lint
```

For `sql-fix`
```bash
docker compose run --rm sql-fix

```

### Full-app development: Run using containers

1. Start Postgres using Docker, `docker compose up -d db`
    - Run reset script, to populate tables
      - Windows, run `.\reset-sql-tables.ps1 --dump`
      - MacOS/Linux, run `./reset-sql-tables.sh --dump`
2. Set the env vars. In the `adrc-db` directory
    - Windows,   run `.\set-env.ps1`
    - MacOS/Linux, run `source set-env.sh`
3. Run `docker compose up -d --build api`
4. Run `docker compose up -d --build dev http dashboard`
    - Note: Make these changes to the docker compose and you can run the dev service instead of the web service (i.e. docker compose up -d --build dev http dashboard)
      - web runs a production build of the frontend which takes a few minutes
      - dev is much faster and just runs a local dev server in a container. Has to be a container so that http service can communicate with it
5. https://localhost to see website
6. The tests in `qa_handler_test.go` can be run now through VS Code. (navigate to the testing (beaker) icon on the left sidebar of vscode and press play)

### Troubleshooting with Full-app development

1. You can check the logs for the containers to see if they have started correctly. For example, you can see the http container's log by running `docker compose logs http`
2. If the http container has not come up correctly, `docker compose up -d --force-recreate http`

### Backend-only development: Run locally using Air

(This is only for backend-only development. Any full-app development will need to use containers because air/localhost cannot communicate with containers)

1. Install [Air](https://github.com/cosmtrek/air) (don't use this anymore)
2. Start Postgres using Docker, `docker compose up -d db`
    - Run reset script, to populate tables
3. Set the env vars. In the `adrc-db` directory
    - Windows,   run `.\set-env.ps1`
    - MacOS/Linux, run `source set-env.sh`
4. In `adrc-db`, run `air` (use `docker compose up -d --build api` now instead)
