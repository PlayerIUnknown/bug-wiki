# Bug Wiki

A wiki that aggregates recently disclosed security research and vulnerability
reports across all major software ecosystems, **grouped by bug type**.

Built with [Astro Starlight](https://starlight.astro.build/) (fast static site,
full-text search, dark mode) and deployed to GitHub Pages. Content is generated
automatically from the [GitHub Security Advisory
database](https://github.com/advisories).

## How it works

```
scripts/fetch-advisories.mjs   GHSA API  -> data/advisories.json
scripts/generate-content.mjs   data JSON -> src/content/docs/{index.mdx,bug-types/*.md}
astro build                    markdown  -> dist/  (static site)
```

Advisories are classified into recognizable bug types (XSS, SQL Injection,
SSRF, Path Traversal, Deserialization, …) via the CWE→bug-type map in
`scripts/lib/taxonomy.mjs`. See the in-app **Methodology** page for details.

## Develop locally

```bash
npm install
npm run build:data   # fetch + generate (set GITHUB_TOKEN to avoid rate limits)
npm run dev          # http://localhost:4321/bug-wiki
```

Regenerate only the pages from already-fetched data with `npm run generate`.

### Environment variables

| Var            | Default | Purpose                                          |
| -------------- | ------- | ------------------------------------------------ |
| `GITHUB_TOKEN` | —       | Raises GHSA API rate limit (60 → 5000 req/hr).   |
| `WINDOW_DAYS`  | `182`   | How far back to include advisories (~6 months).  |
| `MAX_PAGES`    | `50`    | Safety cap on API pagination (100 records/page). |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which fetches fresh data,
builds the site, and deploys to GitHub Pages. A scheduled job refreshes the data
twice a day.

**One-time setup:** in the repository settings, set **Settings → Pages →
Build and deployment → Source** to **GitHub Actions**.
