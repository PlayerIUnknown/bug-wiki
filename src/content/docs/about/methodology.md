---
title: Methodology
description: How this wiki collects, classifies and groups security disclosures.
---

## What this is

Bug Wiki is an automatically generated aggregation of security research and
vulnerability reports disclosed recently across software ecosystems, organized
by **bug type** so you can study what classes of issues are actively being
found and fixed.

## Data source

All entries come from the [GitHub Security Advisory (GHSA)
database](https://github.com/advisories), queried through the public
`api.github.com/advisories` endpoint. GHSA aggregates *reviewed* advisories
across every major packaging ecosystem — npm, PyPI, Go, Maven, RubyGems,
Composer, NuGet, Rust/crates.io, Pub, Swift, Erlang and others — and enriches
each one with:

- a CVE identifier (where assigned) and a GHSA identifier,
- a severity rating (critical / high / moderate / low),
- one or more **CWE** weakness classifications,
- the affected package(s), vulnerable version ranges and first patched version,
- references to the original report, patch or write-up.

Only advisories published within a rolling window (≈6 months by default) are
included.

## How bug types are assigned

Each advisory's CWE list is mapped to a recognizable vulnerability class (for
example `CWE-79` → *Cross-Site Scripting*, `CWE-918` → *Server-Side Request
Forgery*). The first CWE that matches a known class determines the page an
advisory appears on. Advisories whose CWEs aren't in the curated map are placed
under *Other Weaknesses*; those with no CWE at all go under *Uncategorized*.

The mapping lives in `scripts/lib/taxonomy.mjs` and is easy to extend.

## Refresh cadence

A scheduled GitHub Actions workflow re-runs the fetch + generate pipeline and
redeploys the site, so the listings stay current without manual work.

## Caveats

- GHSA covers open-source package ecosystems well, but is **not** a complete
  view of all disclosed research (e.g. bug-bounty reports on proprietary web
  targets that never receive a CVE/GHSA entry are not represented).
- Severity and CWE classification are as recorded by GHSA and may be revised
  over time.
