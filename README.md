# Syarta Pajaziti — portfolio

A single-page portfolio built with Vite, React, and TypeScript.

## Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually http://localhost:5173.

## Build

```bash
npm run build
```

The production files are written to `dist/`. Preview that build with `npm run preview`.

## Project screenshots

Put PNG files in `public/projects/`. The site already points at these names:

- `sales-qa.png`
- `claimlens.png`
- `bookify.png`
- `chatapp.png`
- `raport-kerreve.png`
- `meals-app.png`
- `quiz-app.png`
- `petadoption.png`
- `beauty-store.png`

Until a file is there, the page shows a placeholder with the project name. After you add or replace a file, refresh the site. No code change is required.

## Project links

Featured projects live in `src/data/projects.ts`. Sales QA and ClaimLens have empty `repoUrl` and `demoUrl` fields. Set `repoUrl` to show **View code**, and `demoUrl` to show **Live demo**.

## Deployment

Pushes are deployed by GitHub Actions with the Vercel CLI. Vercel’s own Git integration is turned off in `vercel.json`, so a push does not deploy twice.

The workflow in `.github/workflows/deploy.yml` runs on every push:

1. Install dependencies and run `npm run build`. A broken build stops the job.
2. On `main`, deploy to production.
3. On any other branch, deploy a preview and print the preview URL in the job log.

The Vercel project belongs to the **Syarta's projects** team. `.vercel/` is gitignored. The org id and project id from `.vercel/project.json` are stored as GitHub Actions secrets, along with a token created at https://vercel.com/account/tokens.

Required repository secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

Set them with the GitHub CLI:

```bash
gh secret set VERCEL_TOKEN
gh secret set VERCEL_ORG_ID
gh secret set VERCEL_PROJECT_ID
```

Or paste each value in the repository under **Settings → Secrets and variables → Actions**. Do not commit the token.
