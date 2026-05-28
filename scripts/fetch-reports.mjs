// Aggregates real, publicly disclosed bug-bounty reports and security research
// from multiple platforms into data/reports.json (normalized + deduplicated).
//
// Sources:
//   1. HackerOne Hacktivity  - live disclosed reports via the public GraphQL
//      endpoint (no auth). Bounded to a recent window. Primary fresh feed.
//   2. GitHub archive        - a curated set of notable disclosed HackerOne
//      reports, hosted on GitHub so it is reachable even under restrictive
//      network policies. Acts as a baseline / offline seed.
//   3. PentesterLand         - cross-platform writeups (Bugcrowd, Intigriti,
//      Medium, research blogs). Best-effort; skipped if unreachable.
//
// Each report is normalized to:
//   { id, source, platform, title, url, weakness, bug_type, severity,
//     bounty, program, researcher, published_at, cve_ids, summary }

import { writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { classifyBugType } from "./lib/taxonomy.mjs";
import { redact } from "./lib/redact.mjs";
import { extractArticleText } from "./lib/extract.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const OUT = resolve(ROOT, "data/reports.json");

// 0 (or unset) means "no window filter" — used when seeding locally.
const WINDOW_DAYS = Number(process.env.WINDOW_DAYS ?? 0);
const H1_MAX = Number(process.env.H1_MAX ?? 1500);
const PL_MAX = Number(process.env.PL_MAX ?? 300);
const PL_CONCURRENCY = 6;
const PAGE = 100;

const cutoff = WINDOW_DAYS > 0 ? Date.now() - WINDOW_DAYS * 86400_000 : null;
const withinWindow = (iso) => {
  if (!cutoff || !iso) return true;
  const t = Date.parse(iso);
  return Number.isNaN(t) ? true : t >= cutoff;
};

const normSeverity = (s) => {
  const v = String(s || "").toLowerCase();
  if (["critical", "high", "medium", "low"].includes(v)) return v;
  if (v === "none" || v === "informational" || v === "info") return "none";
  return "unknown";
};

// ---------------------------------------------------------------------------
// Source 1: HackerOne Hacktivity (live GraphQL, no auth)
// ---------------------------------------------------------------------------
const H1_GRAPHQL = "https://hackerone.com/graphql";
const H1_QUERY = `query HacktivitySearchQuery($queryString: String!, $from: Int, $size: Int, $sort: SortInput!) {
  me { id __typename }
  search(index: CompleteHacktivityReportIndex, query_string: $queryString, from: $from, size: $size, sort: $sort) {
    total_count
    nodes {
      __typename
      ... on HacktivityDocument {
        id _id severity_rating cve_ids cwe total_awarded_amount
        reporter { username __typename }
        team { handle name __typename }
        report { id _id title url substate disclosed_at
          report_generated_content { id hacktivity_summary __typename } }
      }
    }
  }
}`;

async function fetchHackerOne() {
  const out = [];
  for (let from = 0; from < H1_MAX; from += PAGE) {
    const size = Math.min(PAGE, H1_MAX - from);
    const body = {
      operationName: "HacktivitySearchQuery",
      variables: {
        queryString: "disclosed:true",
        size,
        from,
        sort: { field: "latest_disclosable_activity_at", direction: "DESC" },
        product_area: "hacktivity",
        product_feature: "overview",
      },
      query: H1_QUERY,
    };
    let json;
    try {
      const res = await fetch(H1_GRAPHQL, {
        method: "POST",
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
          "Content-Type": "application/json",
          Accept: "*/*",
          "X-Product-Area": "hacktivity",
          "X-Product-Feature": "overview",
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      json = await res.json();
    } catch (e) {
      console.warn(`[h1] stopped at from=${from}: ${e.message}`);
      break;
    }
    const nodes = json?.data?.search?.nodes ?? [];
    if (nodes.length === 0) break;
    for (const n of nodes) {
      const r = n.report ?? {};
      out.push({
        id: `h1-${n._id ?? n.id}`,
        source: "hackerone",
        platform: "HackerOne",
        title: r.title ?? "",
        url: r.url ?? "",
        weakness: n.cwe ?? "",
        severity: normSeverity(n.severity_rating),
        bounty: typeof n.total_awarded_amount === "number" ? n.total_awarded_amount : null,
        program: n.team?.name || n.team?.handle || "",
        researcher: n.reporter?.username ?? "",
        published_at: r.disclosed_at ?? null,
        cve_ids: n.cve_ids ?? [],
        summary: redact(r.report_generated_content?.hacktivity_summary ?? ""),
      });
    }
    console.log(`[h1] from=${from}: +${nodes.length} (total ${out.length})`);
    if (nodes.length < size) break;
  }
  const filtered = out.filter((r) => withinWindow(r.published_at));
  console.log(`[h1] ${filtered.length}/${out.length} within window`);
  return filtered;
}

// ---------------------------------------------------------------------------
// Source 2: GitHub archive of notable disclosed HackerOne reports
// (reachable even when hackerone.com is blocked). Kept regardless of window.
// ---------------------------------------------------------------------------
const ARCHIVE_REPO = "yhy0/ghsa-skill-builder";
const ARCHIVE_REF = "e1ad642bcf57f22d319f334fb79fa094712d80ed";
const ARCHIVE_CATEGORIES = [
  "xss", "sqli", "ssrf", "idor", "command-injection", "info-disclosure",
  "access-control", "path-traversal", "business-logic", "memory-corruption",
  "request-forgery",
];

async function fetchArchive() {
  const out = [];
  for (const cat of ARCHIVE_CATEGORIES) {
    const url = `https://raw.githubusercontent.com/${ARCHIVE_REPO}/${ARCHIVE_REF}/data/h1_by_category/${cat}.json`;
    try {
      const res = await fetch(url, { headers: { "User-Agent": "bug-wiki" } });
      if (!res.ok) continue;
      const reports = await res.json();
      for (const r of reports) {
        out.push({
          id: `h1-${r.id}`,
          source: "github-archive",
          platform: "HackerOne",
          title: r.title ?? "",
          url: r.url ?? "",
          weakness: r.cwe ?? "",
          severity: normSeverity(r.severity_rating),
          bounty: typeof r.total_awarded_amount === "number" ? r.total_awarded_amount : null,
          program: r.program_name || r.program || "",
          researcher: r.reporter ?? "",
          published_at: r.disclosed_at ?? null,
          cve_ids: r.cve_ids ?? [],
          summary: redact(r.hacktivity_summary ?? ""),
        });
      }
    } catch (e) {
      console.warn(`[archive] ${cat}: ${e.message}`);
    }
  }
  console.log(`[archive] ${out.length} curated reports`);
  return out;
}

// ---------------------------------------------------------------------------
// Source 3: PentesterLand cross-platform writeups (Bugcrowd, Intigriti,
// Medium, research blogs). Fetches the master writeups.json then pulls each
// linked article's text so it can be embedded inline. Best-effort.
// ---------------------------------------------------------------------------
async function fetchPentesterLand() {
  const url = "https://pentester.land/writeups.json";
  let data;
  try {
    const res = await fetch(url, { headers: { "User-Agent": "bug-wiki" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch (e) {
    console.warn(`[pentesterland] skipped (index): ${e.message}`);
    return [];
  }
  const items = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];

  // Normalize first, filter to window, sort newest first, cap.
  const entries = [];
  for (const w of items) {
    const link = (w.Links && w.Links[0]) || {};
    const title = link.Title || w.Title || "";
    const href = link.Link || w.Link || "";
    if (!href) continue;
    const published = w.PublicationDate || w.AddedDate || null;
    if (!withinWindow(published)) continue;
    entries.push({
      id: `pl-${href}`,
      source: "pentesterland",
      platform: detectPlatform(href),
      title,
      url: href,
      weakness: (w.Bugs || []).join(", "),
      severity: "unknown",
      bounty: null,
      program: (w.Programs || []).join(", "),
      researcher: (w.Authors || []).join(", "),
      published_at: published,
      cve_ids: [],
      summary: "",
    });
  }
  entries.sort((a, b) => Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0));
  const selected = entries.slice(0, PL_MAX);
  console.log(`[pentesterland] ${entries.length} in window, fetching ${selected.length} article texts...`);

  // Fetch each linked article and extract text content.
  let done = 0;
  let withText = 0;
  const queue = selected.slice();
  async function worker() {
    while (queue.length) {
      const r = queue.shift();
      const text = await fetchArticleText(r.url);
      if (text) {
        r.writeup = redact(text);
        r.writeup_source = "article";
        withText += 1;
      }
      done += 1;
      if (done % 25 === 0) {
        console.log(`[pentesterland] ${done}/${selected.length} (with text: ${withText})`);
      }
    }
  }
  await Promise.all(Array.from({ length: PL_CONCURRENCY }, () => worker()));
  console.log(`[pentesterland] done: ${withText}/${selected.length} writeups have inline article text`);
  return selected;
}

function detectPlatform(url) {
  try {
    const h = new URL(url).hostname.toLowerCase();
    if (h.includes("hackerone.com")) return "HackerOne";
    if (h.includes("bugcrowd.com")) return "Bugcrowd";
    if (h.includes("intigriti.com")) return "Intigriti";
    if (h.includes("medium.com")) return "Medium";
    if (h.includes("infosecwriteups.com")) return "InfoSec Writeups";
    if (h.includes("hackerone.com") || h.includes("h1.")) return "HackerOne";
    return h;
  } catch {
    return "Web";
  }
}

async function fetchArticleText(url) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: controller.signal,
      redirect: "follow",
    });
    if (!res.ok) return null;
    const html = await res.text();
    return extractArticleText(html) || null;
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

// ---------------------------------------------------------------------------
// Enrichment: pull each report's full vulnerability_information (the
// researcher's writeup) from HackerOne's per-report JSON endpoint, with a
// GitHub mirror as fallback for environments that block hackerone.com.
// ---------------------------------------------------------------------------
const MIRROR_REPO = "Arshiya0x7/H1_Reports";
const MIRROR_REF = "main";
const ENRICH_CONCURRENCY = 6;

async function fetchWriteup(report) {
  const idMatch = String(report.id).match(/h1-(\d+)/);
  if (!idMatch) return null;
  const id = idMatch[1];

  const sources = [
    {
      label: "h1",
      url: `https://hackerone.com/reports/${id}.json`,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
        Accept: "application/json",
      },
    },
    {
      label: "mirror",
      url: `https://raw.githubusercontent.com/${MIRROR_REPO}/${MIRROR_REF}/Reports/${id}.json`,
      headers: { "User-Agent": "bug-wiki" },
    },
  ];

  for (const src of sources) {
    try {
      const res = await fetch(src.url, { headers: src.headers });
      if (!res.ok) continue;
      const data = await res.json();
      const text = (data?.vulnerability_information || "").trim();
      if (text) return { text: redact(text), source: src.label };
    } catch {
      /* try next source */
    }
  }
  return null;
}

async function enrichWriteups(reports) {
  let done = 0;
  let found = 0;
  const queue = reports.slice();

  async function worker() {
    while (queue.length) {
      const r = queue.shift();
      const w = await fetchWriteup(r);
      if (w) {
        r.writeup = w.text;
        r.writeup_source = w.source;
        found += 1;
      }
      done += 1;
      if (done % 25 === 0) {
        console.log(`[enrich] ${done}/${reports.length} (writeups: ${found})`);
      }
    }
  }
  await Promise.all(
    Array.from({ length: ENRICH_CONCURRENCY }, () => worker()),
  );
  console.log(`[enrich] done: ${found}/${reports.length} reports have full writeup`);
}

// ---------------------------------------------------------------------------
async function main() {
  const results = await Promise.allSettled([
    fetchHackerOne(),
    fetchArchive(),
    fetchPentesterLand(),
  ]);
  const merged = results.flatMap((r) => (r.status === "fulfilled" ? r.value : []));

  // Deduplicate by URL (canonical), preferring entries that already have
  // an inline writeup, then live HackerOne over the static GitHub archive.
  const richness = (r) => (r.writeup ? 3 : 0) + (r.source === "hackerone" ? 2 : 0) + (r.source === "pentesterland" ? 1 : 0);
  const byKey = new Map();
  for (const r of merged) {
    r.bug_type = classifyBugType(r.weakness, r.cve_ids);
    const key = (r.url || r.id || "").toLowerCase();
    const existing = byKey.get(key);
    if (!existing || richness(r) > richness(existing)) {
      byKey.set(key, r);
    }
  }

  const reports = [...byKey.values()].sort((a, b) => {
    const ta = Date.parse(a.published_at || 0) || 0;
    const tb = Date.parse(b.published_at || 0) || 0;
    return tb - ta;
  });

  // Best-effort: enrich each report with its full writeup (vulnerability_information).
  if (process.env.SKIP_ENRICH !== "1") {
    await enrichWriteups(reports);
  }

  const payload = {
    generated_at: new Date().toISOString(),
    window_days: WINDOW_DAYS,
    count: reports.length,
    sources: [...new Set(reports.map((r) => r.source))],
    platforms: [...new Set(reports.map((r) => r.platform))],
    reports,
  };

  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(payload, null, 2) + "\n");
  console.log(`[fetch] Wrote ${reports.length} reports to ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
