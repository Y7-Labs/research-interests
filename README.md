# Y7 Labs Research documents

This repository contains the Y7 Labs Research foundation draft and a bilingual Docusaurus portal for reading it. The first programme, Agentic Software Engineering & Human-Agent Collaboration (P01), is maintained separately in [ASWE](https://github.com/Y7-Labs/ASWE). These documents describe a research direction and proposed methods; they do not report new experiments or validated findings.

The English source text lives in `docs/`. Its French translation lives in `i18n/fr/docusaurus-plugin-content-docs/current/`. Docusaurus supplies the language switch and locale routes. Keep the two languages aligned when revising a document. The portal adds navigation but does not change the scientific status of the documents.

The documentation portal uses dark mode only; the language switch remains available.

## Local preview

Requires Node.js 20 or later.

```sh
npm install
npm run build
npm run serve
```

The portal is published to GitHub Pages at `https://y7-labs.github.io/research-interests/`. French pages use `/research-interests/fr/`. The workflow in `.github/workflows/deploy.yml` builds both languages on each push to `main` and deploys the generated `build/` directory.

The Cloudflare portal is published at `https://research.y7labs.studio/` and `/fr/` with a static-assets Worker. GitHub Pages remains available as an alternate address. To redeploy through `.github/workflows/deploy-cloudflare.yml`, first set repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, then run the workflow manually. It builds Docusaurus with `DOCS_DEPLOY_TARGET=cloudflare`, checks the deployment locally, and publishes `build/`. Those secrets are not yet configured, so this workflow is not currently ready to run.
