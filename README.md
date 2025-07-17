# ADRC Database

Welcome, this repo will host the implementation of a web interface for the
[Shiley-Marcos Alzheimer's Disease Research Center][1]'s dataset.

## Overview

Prior, the group was using a set of AccessDB forms as an interface. We are
currently in the process of porting over some sample data into a PostgreSQL database
and porting the existing form interface to a React App.

![](images/2023-10-03-22-04-18.png)

A glimpse of the old state can be seen above:

- left: various tables (most of which aren't used anymore)
- center: a view of the (Subjects page) (Recruitment tab)
- right: "home page" with navigational buttons to main pages

## Codebase

![](images/2023-10-03-22-13-08.png)

> Link to full LucidChart Diagram [here][2]

### Frontend

Used NextJS framework to quickly ramp up into developing initial pages. Ran
`npx create-next-app` with the following options/tooling:

- Typescript: Adds static typing (type annotations are optional, strict superset of JS) and improves tooling.
- ESLint: Static code analyzer. Lints issues within code during development.
- Tailwind CSS: Utility class based CSS. Works well with React components.
- `src/`: option organizes src files from configs
- App Router: latest NextJS router, reccomended due to working well w/ new React features (SSR)

### Backend

Entirely containerized using docker as a backend service. Read more on Docker
compose to understand exposed ports and custom/optimized image building.

See [Backend README.md](./adrc-db/README.md) for more details.

- GoLang
  - API endpoint handler
  - client DB abstraction
- PostgreSQL DB
  - hosts data

### Prescribed Reading

Go

- [Tour of Go][3]. An overview of major features of GoLang
- [Effective Go][15]. Note on conventions and properties of the language.
  > Serves more as a reference. I'll refer to specific sections during code review
  > if any code changes don't allign with conventions or have unintended side effects
- [Stuff I Wish I’d Known Sooner About Go][4]. Explains how the short decl operator works in certain situations
- [Illustrated guide to SQLX][5]. Explains how to use bindvars, queries, get vs select, struct scanning, etc.
- [Golang HttpTest example][6]. Reference for testing handlers with the built in net/http/httptest lib.

Docker

- [Use containers for development][7]. Demo for containerizing a db service (Go + Cockroach)
- [Best practices for containerizing Go apps w/ Docker][8]. Minimize image size, multi-stage builds, etc.
- [Docker docs: Compose file - Networks][9]. Top-level networks for connecting to existing/reusable networks.

React

- [NextJS: From Javascript to React][10]. Rampup from HTML -> DOM -> JS -> React.
- [NextJS: React Server Side Components][11]. How routing works for server side components.

Tailwind CSS

- [CSS utility classes and separation of concerns][12]. Article exploring the question "Why utility classes?".
- [Tailwind util class cheatsheet][13]. Handy reference for looking up the class you want. Links to tw docs.

Typescript

- [Why Typescript][14]. Explains the typescript system and how it helps with internal tooling and catching bugs.

## Testing

### Steps

1. `cd adrc-db`
2. Run set env scripts: `set-env.ps1` or `set-env.sh`
3. Run tests

The following command runs the backend Go tests:

```
go test ./pkg/... -count=1 -skip '^(TestSubjectClient_ReadRange|TestSubjectClient_Create|Test_ConcurrentUpdateLogging_GetSubjectRoute|Test_Logging_PostRecruitmentRoute|TestProtocolHandler_GetProtocols|TestSubjectHandler_GetSubject|TestSubjectHandler_GetSubjects|TestSubjectHandler_PostSubject|TestSubjectHandler_PatchSubject)$'
```

- Skipped API tests
  - `Test_ConcurrentUpdateLogging_GetSubjectRoute`
  - `Test_Logging_PostRecruitmentRoute`
  - `TestProtocolHandler_GetProtocols`
  - All SubjectHandler tests
    - `TestSubjectHandler_GetSubject`
    - `TestSubjectHandler_GetSubjects`
    - `TestSubjectHandler_PostSubject`
    - `TestSubjectHandler_PatchSubject`

- Skipped db client tests
  - `TestSubjectClient_ReadRange`
  - `TestSubjectClient_Create`

## Onboarding

In this section, I'll be describing the development workflow for contributing
to the project. 
> As of writing, the project is currently hosted on Gitlab and maintained by 
the team at San Diego Supercomputer Center

### SSH Key Setup

See [Gitlab docs: Generate SSH Key Pair][16] for info on genearting keys if
needed (check if you have an `~/.ssh/id_rsa.pub` file)

See [Gitlab docs: Add an SSH key to your Gitlab Account][17] for instructions
on adding the generated public key to your Gitlab account (authenticates you
when you pull/push to/from Gitlab using the git@gitlab.com:project/path url)

See [Gitlab docs: Verify that you can connect][18] for ways to check if SSH
keys were properly set up under your accoun and if you can properly push/pull
with Gitlab.

### Cloning Repo

Once SSH keys are set up under your account, you can clone the repo from 
[Gitlab][19] using the git@gitlab.com:sdsc-rds/client-repos/adrc.git url

```sh
git clone git@gitlab.com:sdsc-rds/client-repos/adrc.git
```

### Dev Workflow

0. Always pull first to keep your loca repo up to date with the most recent changes from the remote repo
    ```sh
    git pull
    ```

1. Branch off of `main`, with the following convention for the feature branch name (issue number prepended, lowercase, kebab-case)
    ```sh
    git checkout -b main ###-feature-name-here
    ```

2. Once progress has been made on your feature/fix, push the new branch to the remote repo with the following:
    ```sh
    git push -u origin HEAD
    ```

3. Open a new Gitlab Merge Request and follow the provided template to help the assigned reviewer understand your changes.
    ```md
    **Overview**:
    - brief description of code changes
    - expected behavior
    - notable features

    **Advisory**:
    - [ ] any known issues or odd behaviour
    - [ ] any pending changes to fix minor bugs discovered
    - [ ] any dependencies or potential effect on other features

    **Related**:
    - issue number this addresses (auto-generated if branch starts with issue number)
    - any other tangentially related merge requests or issues

    /assign @aks012
    /milestone %"ADRC Sprint 7" 
    ```

    - the last 2 are [Gitlab quick actions][20] used for internal tracking purposes

# Documentation TODO:

- [ ] Write up on project description
  - [x] ADRC project
  - [ ] ADRC goal and team info
  - [ ] Database relations
  - [ ] Main pages
  - [ ] Page tabs
- [ ] Write up overview on codebase
  - [x] tech stack
  - [ ] file hierarchy (delegate to backend/frontend README)
  - [ ] git etiquette
  - [x] development workflow
- [ ] Write up onboarding docs for contributing to codebase
  - [x] Cloning repo
  - [x] SSH key setup
  - [ ] Installation (delegate to backend/frontend README)
    - node
    - Docker Desktop
    - AccessDB
    - Localhost setup
  - [ ] Dev environment set up
    - VSCode extensions
    - Go/PostgreSQL/node versions
    - Linting for style/standards (eslint)
  - [x] Frontend (reading + reference material)
    - HTML -> React -> nextJS
    - Typescript JS
    - Tailwind CSS
  - [ ] Backend (reading + interactive material)
    - Go backend API
    - PostgreSQL DB
    - Testing
    - Qualtrics interactions
- [ ] Write onboarding docs for devops
  - [ ] Production builds
    - NextJS
    - Go-PostgreSQL docker containers
  - [ ] RHEL VMs
    - UCSD Health ITS
- [ ] Add Visuals or a link hosting the production deployment of theproject
- [ ] Set up badges for passing tests / style linting / code coverage / etc
- [ ] Set up a roadmap for progress tracking
- [ ] Set up extensive "Usage" docs for each feature (on each page / tab)
- [ ] Set up support system (issue tracker, email, forum, etc.)
- [ ] List contributors / acknowledgements?
- [ ] Specify a license
- [ ] Project Status

# Dev-Ops setup TODO:

- [ ] [Set up project integrations](https://gitlab.com/sdsc-rds/client-repos/adrc-db/-/settings/integrations)
- [ ] [Invite team members and collaborators](https://docs.gitlab.com/ee/user/project/members/)
- [ ] [Create a new merge request](https://docs.gitlab.com/ee/user/project/merge_requests/creating_merge_requests.html)
- [ ] [Automatically close issues from merge requests](https://docs.gitlab.com/ee/user/project/issues/managing_issues.html#closing-issues-automatically)
- [ ] [Enable merge request approvals](https://docs.gitlab.com/ee/user/project/merge_requests/approvals/)
- [ ] [Set auto-merge](https://docs.gitlab.com/ee/user/project/merge_requests/merge_when_pipeline_succeeds.html)
- [ ] [Get started with GitLab CI/CD](https://docs.gitlab.com/ee/ci/quick_start/index.html)
- [ ] [Analyze your code for known vulnerabilities with Static Application Security Testing(SAST)](https://docs.gitlab.com/ee/user/application_security/sast/)
- [ ] [Deploy to Kubernetes, Amazon EC2, or Amazon ECS using Auto Deploy](https://docs.gitlab.com/ee/topics/autodevops/requirements.html)
- [ ] [Use pull-based deployments for improved Kubernetes management](https://docs.gitlab.com/ee/user/clusters/agent/)
- [ ] [Set up protected environments](https://docs.gitlab.com/ee/ci/environments/protected_environments.html)

[1]: https://neurosciences.ucsd.edu/centers-programs/adrc/index.html
[2]: https://lucid.app/lucidchart/f9f1aede-fbf8-45fb-b258-95ae7c4d7019/edit?viewport_loc=-2376%2C-766%2C4608%2C2302%2CzxzmIDe-CSI2&invitationId=inv_b3370041-422f-4e46-8f0a-e427f1111dac
[3]: https://go.dev/tour/welcome/1
[4]: https://medium.com/swlh/stuff-i-wish-id-known-sooner-about-variable-assignments-in-golang-f00317b57bcb
[5]: http://jmoiron.github.io/sqlx
[6]: https://golang.cafe/blog/golang-httptest-example.html
[7]: https://docs.docker.com/language/golang/develop/
[8]: https://snyk.io/blog/containerizing-go-applications-with-docker/
[9]: https://docs.docker.com/compose/compose-file/06-networks/
[10]: https://nextjs.org/learn/foundations/from-javascript-to-react
[11]: https://nextjs.org/docs/app/building-your-application/rendering#server-components
[12]: https://adamwathan.me/css-utility-classes-and-separation-of-concerns/
[13]: https://tailwindcomponents.com/cheatsheet/
[14]: https://basarat.gitbook.io/typescript/getting-started/why-typescript
[15]: https://go.dev/doc/effective_go#package-names
[16]: https://docs.gitlab.com/ee/user/ssh.html#generate-an-ssh-key-pair
[17]: https://docs.gitlab.com/ee/user/ssh.html#add-an-ssh-key-to-your-gitlab-account
[18]: https://docs.gitlab.com/ee/user/ssh.html#verify-that-you-can-connect
[19]: https://gitlab.com/sdsc-rds/client-repos/ADRC
[20]: https://docs.gitlab.com/ee/user/project/quick_actions.html