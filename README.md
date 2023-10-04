# ADRC Database

Welcome, this repo will host the implementation of a web interface for the
[Shiley-Marcos Alzheimer's Disease Research Center](https://neurosciences.ucsd.edu/centers-programs/adrc/index.html)'s dataset.

## Overview

Prior, the group was using a set of AccessDB forms as an interface. We are
currently in the process of porting over some sample data into a MySQL database
and porting the existing form interface to a React App.

![](images/2023-10-03-22-04-18.png)

A glimpse of the old state can be seen above:

- left: various tables (most of which aren't used anymore)
- center: a view of the (Subjects page) (Recruitment tab)
- right: "home page" with navigational buttons to main pages

## Codebase

![](images/2023-10-03-22-13-08.png)

> Link to full LucidChart Diagram [here](https://lucid.app/lucidchart/f9f1aede-fbf8-45fb-b258-95ae7c4d7019/edit?viewport_loc=-2376%2C-766%2C4608%2C2302%2CzxzmIDe-CSI2&invitationId=inv_b3370041-422f-4e46-8f0a-e427f1111dac)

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

![](images/2023-10-03-22-20-31.png)

The above is a demo of the related Go internal packages and how they interact
with eachother, the incoming http requests, and the MySQL database.

- GoLang
  - API endpoint handler
  - client DB abstraction
- MySQL DB
  - hosts data

# Documentation TODO:

- [ ] Write up on project description
  - [x] ADRC project
  - [ ] ADRC goal and team info
  - [ ] Database relations
  - [ ] Main pages
  - [ ] Page tabs
- [ ] Write up overview on codebase
  - [x] tech stack
  - [ ] file hierarchy
  - [ ] git etiquette
  - [ ] development workflow
- [ ] Write up onboarding docs for contributing to codebase
  - [ ] Cloning repo
  - [ ] SSH key setup
  - [ ] Installation
    - node
    - Docker Desktop
    - AccessDB
    - Localhost setup
  - [ ] Dev environment set up
    - VSCode extensions
    - Go/MySQL/node versions
    - Linting for style/standards (eslint)
  - [ ] Frontend (reading + reference material)
    - HTML -> React -> nextJS
    - Typescript JS
    - Tailwind CSS
  - [ ] Backend (reading + interactive material)
    - Go backend API
    - MySQL DB
    - Testing
    - Qualtrics interactions
- [ ] Write onboarding docs for devops
  - [ ] Production builds
    - NextJS
    - Go-MySQL docker containers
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
