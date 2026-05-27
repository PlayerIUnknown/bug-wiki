// Fetches recently published security advisories from the public GitHub
// Security Advisory (GHSA) database and writes them to data/advisories.json.
//
// GHSA aggregates reviewed disclosures across every packaging ecosystem
// (npm, PyPI, Go, Maven, RubyGems, Composer, NuGet, Rust, etc.) with CVE
// IDs, CWE classification, severity, affected packages and references — an
// ideal structured source for a "what got disclosed recently" wiki.
//
// Auth: set GITHUB_TOKEN to raise the rate limit from 60 to 5000 req/hr.
// In GitHub Actions the built-in secrets.GITHUB_TOKEN is passed through.

import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT = resolve(ROOT, "data/advisories.json");

const WINDOW_DAYS = Number(process.env.WINDOW_DAYS ?? 182); // ~6 months
const MAX_PAGES = Number(process.env.MAX_PAGES ?? 50);
const PER_PAGE = 100;
const API = "https://api.github.com/advisories";

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";

function cutoffDate() {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - WINDOW_DAYS);
  return d.toISOString().slice(0, 10);
}

function headers() {
  /** @type {Record<string,string>} */
  const h = {
    Accept: "application/vnd.github+json",
    "User-Agent": "bug-wiki-aggregator",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

/** Parse the RFC-5988 Link header to find the `next` page URL. */
function nextLink(linkHeader) {
  if (!linkHeader) return null;
  for (const part of linkHeader.split(",")) {
    const m = part.match(/<([^>]+)>\s*;\s*rel="next"/);
    if (m) return m[1];
  }
  return null;
}

async function main() {
  const since = cutoffDate();
  const params = new URLSearchParams({
    per_page: String(PER_PAGE),
    sort: "published",
    direction: "desc",
    published: `>=${since}`,
  });
  let url = `${API}?${params.toString()}`;

  if (!token) {
    console.warn(
      "[fetch] No GITHUB_TOKEN set — limited to 60 requests/hr. " +
        "Results may be partial.",
    );
  }

  /** @type {any[]} */
  const all = [];
  let page = 0;

  while (url && page < MAX_PAGES) {
    page += 1;
    const res = await fetch(url, { headers: headers() });

    if (res.status === 403 || res.status === 429) {
      const remaining = res.headers.get("x-ratelimit-remaining");
      console.warn(
        `[fetch] Rate limited (HTTP ${res.status}, remaining=${remaining}) ` +
          `after ${all.length} advisories. Stopping early.`,
      );
      break;
    }
    if (!res.ok) {
      throw new Error(`GHSA request failed: HTTP ${res.status} ${res.statusText}`);
    }

    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;

    for (const a of batch) {
      all.push({
        ghsa_id: a.ghsa_id,
        cve_id: a.cve_id ?? null,
        summary: a.summary ?? "",
        severity: (a.severity ?? "unknown").toLowerCase(),
        published_at: a.published_at,
        updated_at: a.updated_at,
        html_url: a.html_url,
        cwes: (a.cwes ?? []).map((c) => ({ cwe_id: c.cwe_id, name: c.name })),
        vulnerabilities: (a.vulnerabilities ?? []).map((v) => ({
          ecosystem: v.package?.ecosystem ?? null,
          package: v.package?.name ?? null,
          vulnerable_version_range: v.vulnerable_version_range ?? null,
          first_patched_version: v.first_patched_version ?? null,
        })),
        references: (a.references ?? []).slice(0, 8),
        source_code_location: a.source_code_location ?? null,
      });
    }

    console.log(`[fetch] page ${page}: +${batch.length} (total ${all.length})`);
    url = nextLink(res.headers.get("link"));
  }

  // Newest first, de-duplicated by GHSA id.
  const seen = new Set();
  const advisories = all
    .filter((a) => (seen.has(a.ghsa_id) ? false : seen.add(a.ghsa_id)))
    .sort((x, y) => (x.published_at < y.published_at ? 1 : -1));

  const payload = {
    generated_at: new Date().toISOString(),
    window_days: WINDOW_DAYS,
    since,
    source: "GitHub Security Advisory database (api.github.com/advisories)",
    count: advisories.length,
    advisories,
  };

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(payload, null, 2) + "\n");
  console.log(`[fetch] Wrote ${advisories.length} advisories to ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
