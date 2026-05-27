---
title: Methodology
description: How this wiki collects, classifies and groups disclosed reports.
---

## What this is

Bug Wiki is an automatically generated aggregation of **real, publicly
disclosed bug-bounty reports and security research** from across platforms,
organized by **bug type** so you can study what classes of issues researchers
are actually finding and getting paid for.

## Data sources

1. **HackerOne Hacktivity** — publicly disclosed reports pulled from
   HackerOne's GraphQL hacktivity feed (`hackerone.com/graphql`). Each report
   contributes its title, weakness (bug type), severity, bounty, program,
   researcher, disclosure date and a generated summary.
2. **GitHub archive** — a curated set of notable disclosed HackerOne reports
   mirrored on GitHub. This guarantees the wiki has real content even when the
   live HackerOne endpoint is unreachable (e.g. from a restricted network).
3. **PentesterLand** — the community list of bug-bounty writeups, which spans
   HackerOne, Bugcrowd, Intigriti, Medium and independent research blogs. Used
   on a best-effort basis to broaden cross-platform coverage.

Reports from all sources are normalized to a common shape and **deduplicated**
(live HackerOne entries take precedence over the archive).

## How bug types are assigned

Each report's weakness text (and any CVE/CWE identifiers) is matched against an
ordered set of patterns to assign a single recognizable bug type — for example
`Cross-site Scripting (XSS) - Stored` → *Cross-Site Scripting (XSS)*,
`Improper Access Control - Generic` → *Broken Access Control*. The most specific
pattern wins. Reports that match nothing fall under *Other / Uncategorized*.

The classifier lives in `scripts/lib/taxonomy.mjs` and is easy to extend.

## Recency

A `WINDOW_DAYS` filter (≈6 months in production) bounds the **live** feeds to
recent disclosures. The curated GitHub archive is always included as a baseline
of notable reports, so the listing reflects both fresh activity and well-known
cases. The Overview page shows the actual date range of the current snapshot.

## Refresh cadence

A scheduled GitHub Actions workflow re-runs the fetch + generate pipeline and
redeploys the site twice a day, so the listings stay current.

## Caveats

- Disclosure feeds are inherently partial: only reports that programs choose to
  make public appear here, and platforms differ in how much they expose.
- Severity, bounty and weakness classification are as recorded by the source
  platform and may be revised over time.
- The HackerOne and PentesterLand endpoints are unofficial/public and may change
  or rate-limit; the pipeline is built to degrade gracefully when they do.
