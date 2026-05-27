# Bug Wiki

A wiki that aggregates **real, publicly disclosed bug-bounty reports and
security research** from across platforms — HackerOne, PentesterLand, Bugcrowd,
Intigriti and independent research — **grouped by bug type**.

Built with [Astro Starlight](https://starlight.astro.build/) (fast static site,
full-text search, dark mode) and deployed to GitHub Pages. Content is generated
automatically from public disclosure feeds.

## How it works

```
scripts/fetch-reports.mjs      sources -> data/reports.json   (normalized + deduped)
scripts/generate-content.mjs   reports -> src/content/docs/{index.mdx,bug-types/*.md}
astro build                    markdown -> dist/  (static site)
```

### Data sources

1. **HackerOne Hacktivity** — live disclosed reports via the public GraphQL
   endpoint (`hackerone.com/graphql`, no auth). Primary fresh feed, bounded to a
   recent window.
2. **GitHub archive** — a curated set of notable disclosed HackerOne reports
   hosted on GitHub, reachable even under restrictive network policies. Acts as
   an offline seed / baseline.
3. **PentesterLand** — cross-platform writeups (Bugcrowd, Intigriti, Medium,
   research blogs). Best-effort; skipped if unreachable.

Each report is normalized to `{ title, url, weakness, bug_type, severity,
bounty, program, researcher, platform, published_at, … }` and classified into a
recognizable bug type (XSS, SSRF, IDOR, SQLi, …) by the matcher in
`scripts/lib/taxonomy.mjs`. See the in-app **Methodology** page for details.

> Note: some networks (including certain sandboxed CI/dev environments) block
> `hackerone.com` and `pentester.land`. The fetcher degrades gracefully — it
> uses whatever sources are reachable and always falls back to the GitHub
> archive, so a build is never empty. GitHub Actions runners have open egress,
> so the deployed site gets the full live feed.

## Develop locally

```bash
npm install
WINDOW_DAYS=0 npm run build:data   # fetch + generate (0 = no recency filter for seeding)
npm run dev                        # http://localhost:4321/bug-wiki
```

Regenerate only the pages from already-fetched data with `npm run generate`.

### Environment variables

| Var           | Default | Purpose                                                        |
| ------------- | ------- | -------------------------------------------------------------- |
| `WINDOW_DAYS` | `0`     | Recency filter (days) for live feeds. `0` = no filter (seed).  |
| `H1_MAX`      | `1500`  | Max HackerOne hacktivity reports to page through, newest first. |

## Deploy

Pushing to the deploy branch runs `.github/workflows/deploy.yml`, which fetches
fresh reports, builds the site, and deploys to GitHub Pages. A scheduled job
refreshes the data twice a day.

**One-time setup:** in the repository settings, set **Settings → Pages → Build
and deployment → Source** to **GitHub Actions**.
