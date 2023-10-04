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

## Documentation TODO:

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
  - [ ] Frontend
    - HTML -> React -> nextJS
    - Typescript JS
    - Tailwind CSS
  - [ ] Backend
    - Go backend API
    - MySQL DB
    - Qualtrics interactions

Dev-Ops setup TODO:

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

# README TODO

## Description

Let people know what your project can do specifically. Provide context and add a link to any reference visitors might be unfamiliar with. A list of Features or a Background subsection can also be added here. If there are alternatives to your project, this is a good place to list differentiating factors.

## Badges

On some READMEs, you may see small images that convey metadata, such as whether or not all the tests are passing for the project. You can use Shields to add some to your README. Many services also have instructions for adding a badge.

## Visuals

Depending on what you are making, it can be a good idea to include screenshots or even a video (you'll frequently see GIFs rather than actual videos). Tools like ttygif can help, but check out Asciinema for a more sophisticated method.

## Installation

Within a particular ecosystem, there may be a common way of installing things, such as using Yarn, NuGet, or Homebrew. However, consider the possibility that whoever is reading your README is a novice and would like more guidance. Listing specific steps helps remove ambiguity and gets people to using your project as quickly as possible. If it only runs in a specific context like a particular programming language version or operating system or has dependencies that have to be installed manually, also add a Requirements subsection.

## Usage

Use examples liberally, and show the expected output if you can. It's helpful to have inline the smallest example of usage that you can demonstrate, while providing links to more sophisticated examples if they are too long to reasonably include in the README.

## Support

Tell people where they can go to for help. It can be any combination of an issue tracker, a chat room, an email address, etc.

## Roadmap

If you have ideas for releases in the future, it is a good idea to list them in the README.

## Contributing

State if you are open to contributions and what your requirements are for accepting them.

For people who want to make changes to your project, it's helpful to have some documentation on how to get started. Perhaps there is a script that they should run or some environment variables that they need to set. Make these steps explicit. These instructions could also be useful to your future self.

You can also document commands to lint the code or run tests. These steps help to ensure high code quality and reduce the likelihood that the changes inadvertently break something. Having instructions for running tests is especially helpful if it requires external setup, such as starting a Selenium server for testing in a browser.

## Authors and acknowledgment

Show your appreciation to those who have contributed to the project.

## License

For open source projects, say how it is licensed.

## Project status

If you have run out of energy or time for your project, put a note at the top of the README saying that development has slowed down or stopped completely. Someone may choose to fork your project or volunteer to step in as a maintainer or owner, allowing your project to keep going. You can also make an explicit request for maintainers.
