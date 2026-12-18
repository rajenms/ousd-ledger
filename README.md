# ousd-ledger

Built with [Astro](https://astro.build), TypeScript (strict), and MDX. Deployed on Vercel.

## Requirements

- Node.js 22.23.4 or newer (pinned to 22.23.5 in `.nvmrc`)
- npm

If you use nvm:

```sh
nvm use
```

## Local development

```sh
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:4321
```

## Commands

| Command                | What it does                                       |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the local dev server                         |
| `npm run build`        | Build the site for production (Vercel output)      |
| `npm run preview`      | Preview the production build locally               |
| `npm run check`        | Type-check with `astro check`                      |
| `npm run lint`         | Lint with ESLint                                   |
| `npm run lint:fix`     | Lint and auto-fix what ESLint can                  |
| `npm run format`       | Format all files with Prettier                     |
| `npm run format:check` | Check formatting without writing changes           |
| `npm run validate`     | Run type check, lint, and format check in one step |

## Project structure

```
scripts/            build and data scripts
src/
├── components/     shared Astro components
├── content/
│   ├── budget/     one JSON file per board budget report
│   ├── glossary/   glossary terms
│   └── topics/     topic pages
├── data/           budget-schema.ts, plus page types and placeholder data
├── layouts/        page shells (BaseLayout: head, header, footer)
├── lib/            formatting and budget helpers (getCurrentReport)
├── pages/          routes
└── styles/         global.css with design tokens
```

## Budget data

Each board budget report (Adopted Budget, First Interim, Second Interim) is one
JSON file in `src/content/budget/`, named like `2026-27-first-interim.json`.
`src/data/budget-schema.ts` defines the format and `astro build` rejects any file
that doesn't match it.

Every number is a figure with its source:

```json
{
  "value": 874000000,
  "unit": "usd",
  "source": {
    "document": "2026-27 Adopted Budget",
    "url": "https://…/adopted-budget.pdf",
    "page": 12
  }
}
```

- `unit` is `usd` (whole dollars), `percent` (2.5 means 2.5%) or `rating`.
- `page` is the PDF page. Use `null` only for a web page with no page numbers.
- Set `"computed": true` on a figure you worked out rather than read off the page.
- `status` is `draft` until someone checks each figure against its page, then
  `checked`. `example.json` has status `example`: it shows the format with
  made-up numbers and the site never displays it.
- `getCurrentReport()` in `src/lib/budget.ts` returns the report with the
  newest board meeting date.

## CI

Every pull request runs install, `astro check`, lint, and build via GitHub Actions (`.github/workflows/ci.yml`).
