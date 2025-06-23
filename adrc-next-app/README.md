This is a [Next.js][1] project bootstrapped with [`create-next-app`][2].

The following options/tooling were enabled:

- Typescript: Adds static typing (type annotations are optional, strict superset of JS) and improves tooling.
- ESLint: Static code analyzer. Lints issues within code during development.
- Tailwind CSS: Utility class based CSS. Works well with React components.
- `src/`: option organizes src files from configs
- App Router: latest NextJS router, reccomended due to working well w/ new React features (SSR)

Addendum:
- Prettier: we decided to add a Code formatter to our tech stack for consistent formatting. Please make sure you're using the VSCode Extension: https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode.

## Project Structure

See [nextjs docs: project structure][3]
for general info on typical NextJS project structure.

This will delve a little more into the specifics for ADRC specifically, and will
link any related topics to external sources.

```
└─ src
    ├─ app
    |   ├─ (pages)
    |   |   ├─ protocols    (/protocols)
    |   |   ├─ staff        (/staff)
    |   |   ├─ subjects     (/subjects)
    |   |   └─ page.tsx     (/          [home])
    |   |
    |   ├─ globals.css
    |   ├─ constants.tsx
    |   └─ layout.tsx
    |
    ├─ components
    |   └─ ui
    |       ├─ DataTable.tsx
    |       ├─ dropdown.tsx
    |       ├─ formfield.tsx
    |       ├─ navigator.tsx
    |       ├─ table.tsx
    |       └─ titlebar.tsx
    └─ lib
        └─ util.ts
```

### app

Used by the App Router (latest NextJS router) (see [nextjs docs: routing][4])
to understand how routing works first. This will help explain most of the
file hierarchy.

Also read up on the following 4 sections under the Routing docs:

- [nextjs docs: routing - Defining Routes][13]
- [nextjs docs: routing - Pages & Layouts][14]
- [nextjs docs: routing - Linking & Navigating][15]
- [nextjs docs: routing - Route Groups][12]

---

Continuing with the file hierarchy under the `app` directory:

- (pages): A route group for holding the main pages of the site

  - protocols: routes to "/protocols"; defines UI for tabs under the protocols page
  - staff: routes to "/staff"; defines UI for tabs under the staff page
  - subjects: routes to "/subjects"; defines UI for tabs under the subjects page
  - page.tsx: routes to "/"; defines the UI for the home page

  > The routes will similarly hold
  >
  > - sub-route groups for tabs
  > - page.tsx to define the base UI for that page
  >
  > For more details on these pages, see [Pages section below](#pages)

- globals.css: define [base styles][16] to apply to specific elements

- constants.tsx: centralized place for references to arbitrary variables, including:

  - backend endpoint urls
  - placeholders
  - hard-coded dropdowns (eventually to be phased out in favor of dynamically generated lists)

- layout.tsx: the [root layout][17], equivalent to the DOM root for the project

### components\ui & lib

Holds generic react components used throughout the various pages. The structure
was drawn from [shadcn/ui][18], which is not quite a component library - more of
a reference for building extendible UI components.

components/ui:

- table.tsx: created by [shadcn/ui - Data Table][19], which is built on [TanStack Table][20]
- DataTable.tsx: uses the components defined in table.tsx to created a custom generic table component.
  > tanstack Table Data and Column Definitions used to dynamically render based off content
- formfield.tsx: all-in-one component for `<input/>` elements. Handles text, date, radio, checkbox, etc.
  > some fields can use a `<datalist/>` for autofill, though this is distinct from dropdowns
- dropdown.tsx: component for `<select><options/></select>` groups. Handles dropdowns.
  > as opposed to datalist autofill, user can only select items from dropdown
- titlebar.tsx: handles routing/navigation between pages
- navigator.tsx: handles routing/navigation between tabs within a page
  > more complicated than titlebar. Handles reading/setting for
  >
  > - "tab" url param
  > - window history

lib:

- utils.ts: created by [shadcn/ui][18]. Utility for resolving classname conflicts with tailwind, using [tailwind-merge][21]

## Pages

> TODO: fill out

## Getting Started

First, run the development server:

* If you want to interact with the backend, 
  * Note: in `docker-compose.yml` change `NEXT_CONTAINER: adrc-web` and `NEXT_PORT: ${NEXT_PORT}` to `NEXT_CONTAINER: adrc-dev` and `NEXT_PORT: ${NEXT_DEV_PORT}` and you can run the dev service instead of the web service (i.e. `docker compose up -d --build dev http dashboard`) - make sure not to push these changes of `docker-compose.yml` to the repository.
    * web runs a production build of the frontend which takes a few minutes
    * dev is much faster and just runs a local dev server in a container. Has to be a container so that http service can communicate with it

  * run: `docker compose up -d --build dev` (see the 'Full-app development' section in the README.md in adrc-db for more information on full-app development)

* If you are only interested in seeing the front-end:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000][5] with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`][6] to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation][7] - learn about Next.js features and API.
- [Learn Next.js][8] - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository][9] - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](10) from the creators of Next.js.

Check out our [Next.js deployment documentation](11) for more details.

[1]: https://nextjs.org/
[2]: https://github.com/vercel/next.js/tree/canary/packages/create-next-app
[3]: https://nextjs.org/docs/getting-started/project-structure
[4]: https://nextjs.org/docs/app/building-your-application/routing#the-app-router
[5]: http://localhost:3000
[6]: https://nextjs.org/docs/basic-features/font-optimization
[7]: https://nextjs.org/docs
[8]: https://nextjs.org/learn
[9]: https://github.com/vercel/next.js/
[10]: https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme
[11]: https://nextjs.org/docs/deployment
[12]: https://nextjs.org/docs/app/building-your-application/routing/route-groups
[13]: https://nextjs.org/docs/app/building-your-application/routing/defining-routes
[14]: https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts
[15]: https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating
[16]: https://v1.tailwindcss.com/docs/adding-base-styles
[17]: https://nextjs.org/docs/app/building-your-application/routing/pages-and-layouts#root-layout-require
[18]: https://ui.shadcn.com/docs/installation/next
[19]: https://ui.shadcn.com/docs/components/data-table
[20]: https://tanstack.com/table/v8/docs/guide/introduction
[21]: https://www.npmjs.com/package/tailwind-merge
