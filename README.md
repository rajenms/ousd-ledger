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
│   ├── budget/     budget entries
│   ├── glossary/   glossary terms
│   └── topics/     topic pages
├── data/           structured data files (types.ts, placeholder.ts)
├── layouts/        page shells (BaseLayout: head, header, footer)
├── lib/            formatting helpers
├── pages/          routes
└── styles/         global.css with design tokens
```

## CI

Every pull request runs install, `astro check`, lint, and build via GitHub Actions (`.github/workflows/ci.yml`).
