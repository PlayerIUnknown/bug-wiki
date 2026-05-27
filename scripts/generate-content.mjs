// Reads data/advisories.json and generates the wiki content:
//   - src/content/docs/index.mdx        (overview + stats)
//   - src/content/docs/bug-types/*.md   (one page per bug type)
// Run after scripts/fetch-advisories.mjs.

import { writeFile, mkdir, rm, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { bugTypeForAdvisory, slugForBugType } from "./lib/taxonomy.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DATA = resolve(ROOT, "data/advisories.json");
const DOCS = resolve(ROOT, "src/content/docs");
const BUG_DIR = resolve(DOCS, "bug-types");

const SEV_ORDER = { critical: 0, high: 1, moderate: 2, medium: 2, low: 3, unknown: 4 };

// Escape external text for safe inclusion in a Markdown table cell:
// neutralize HTML (advisory summaries are untrusted) and table/markdown syntax.
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, " ")
    .trim();
}

function sevPill(sev) {
  const s = (sev || "unknown").toLowerCase();
  return `<span class="sev sev-${s}">${s}</span>`;
}

function fmtDate(iso) {
  if (!iso) return "—";
  return iso.slice(0, 10);
}

function pkgLabel(a) {
  const v = a.vulnerabilities?.[0];
  if (!v) return "—";
  const eco = v.ecosystem ? `${v.ecosystem}: ` : "";
  return esc(`${eco}${v.package ?? "—"}`);
}

function advisoryTitle(a) {
  return esc(a.summary || a.cve_id || a.ghsa_id || "Advisory");
}

function advisoryLink(a) {
  const id = a.cve_id || a.ghsa_id;
  return `[${esc(id)}](${a.html_url})`;
}

async function main() {
  if (!existsSync(DATA)) {
    throw new Error(
      `Missing ${DATA}. Run "npm run fetch" first (needs GITHUB_TOKEN for full data).`,
    );
  }
  const { advisories, generated_at, window_days } = JSON.parse(
    await readFile(DATA, "utf8"),
  );

  // Actual coverage from the data (the fetch may stop early on rate limits,
  // so report the real oldest/newest rather than the requested window).
  const dates = advisories.map((a) => a.published_at).filter(Boolean).sort();
  const coverage = {
    oldest: dates.length ? dates[0].slice(0, 10) : "—",
    newest: dates.length ? dates[dates.length - 1].slice(0, 10) : "—",
  };

  // Group by bug type.
  /** @type {Map<string, any[]>} */
  const groups = new Map();
  for (const a of advisories) {
    const type = bugTypeForAdvisory(a.cwes);
    if (!groups.has(type)) groups.set(type, []);
    groups.get(type).push(a);
  }

  // Sort each group's advisories: severity then recency.
  for (const list of groups.values()) {
    list.sort((x, y) => {
      const s = (SEV_ORDER[x.severity] ?? 4) - (SEV_ORDER[y.severity] ?? 4);
      if (s !== 0) return s;
      return x.published_at < y.published_at ? 1 : -1;
    });
  }

  // Order bug-type pages by number of advisories (descending).
  const orderedTypes = [...groups.entries()].sort((a, b) => b[1].length - a[1].length);

  // Fresh bug-types directory.
  await rm(BUG_DIR, { recursive: true, force: true });
  await mkdir(BUG_DIR, { recursive: true });

  // Per bug-type pages.
  let order = 0;
  for (const [type, list] of orderedTypes) {
    order += 1;
    const slug = slugForBugType(type);
    const sevCounts = countBy(list, (a) => a.severity);
    const lines = [];
    lines.push("---");
    lines.push(`title: ${JSON.stringify(type)}`);
    lines.push(
      `description: ${JSON.stringify(
        `${list.length} recently disclosed ${type} advisories.`,
      )}`,
    );
    lines.push(`sidebar:`);
    lines.push(`  order: ${order}`);
    lines.push(`  badge:`);
    lines.push(`    text: "${list.length}"`);
    lines.push("---");
    lines.push("");
    lines.push(
      `**${list.length}** advisories classified as **${type}**, disclosed between **${coverage.oldest}** and **${coverage.newest}**.`,
    );
    lines.push("");
    lines.push(
      severitySummaryLine(sevCounts),
    );
    lines.push("");
    lines.push("| Severity | Summary | Package | CVE / GHSA | Published |");
    lines.push("| --- | --- | --- | --- | --- |");
    for (const a of list) {
      lines.push(
        `| ${sevPill(a.severity)} | ${advisoryTitle(a)} | ${pkgLabel(a)} | ${advisoryLink(
          a,
        )} | ${fmtDate(a.published_at)} |`,
      );
    }
    lines.push("");
    await writeFile(resolve(BUG_DIR, `${slug}.md`), lines.join("\n"));
  }

  await writeIndex({ advisories, generated_at, window_days, coverage, orderedTypes });

  console.log(
    `[generate] ${advisories.length} advisories across ${orderedTypes.length} bug types.`,
  );
}

function countBy(list, fn) {
  const m = {};
  for (const x of list) {
    const k = fn(x);
    m[k] = (m[k] ?? 0) + 1;
  }
  return m;
}

function severitySummaryLine(sevCounts) {
  const parts = ["critical", "high", "moderate", "low"]
    .filter((s) => sevCounts[s] || (s === "moderate" && sevCounts.medium))
    .map((s) => {
      const n = s === "moderate" ? (sevCounts.moderate ?? 0) + (sevCounts.medium ?? 0) : sevCounts[s];
      return `${sevPill(s)} ${n}`;
    });
  return parts.length ? `Severity breakdown: ${parts.join(" · ")}` : "";
}

async function writeIndex(ctx) {
  const { advisories, generated_at, window_days, coverage, orderedTypes } = ctx;
  const sevCounts = countBy(advisories, (a) => a.severity);
  const ecoCounts = countBy(
    advisories.flatMap((a) => a.vulnerabilities.map((v) => v.ecosystem).filter(Boolean)),
    (e) => e,
  );
  const topEco = Object.entries(ecoCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);

  const lines = [];
  lines.push("---");
  lines.push(`title: Overview`);
  lines.push(
    `description: ${JSON.stringify(
      "Recently disclosed security research and reports, grouped by bug type.",
    )}`,
  );
  lines.push("---");
  lines.push("");
  lines.push("import { Card, CardGrid, LinkCard } from '@astrojs/starlight/components';");
  lines.push("");
  lines.push(
    `**Bug Wiki** aggregates security advisories disclosed across all major software ecosystems, grouped by bug type so you can browse what's actively being found and fixed. This snapshot covers **${advisories.length}** disclosures published between **${coverage.oldest}** and **${coverage.newest}** (target window: last ${window_days} days).`,
  );
  lines.push("");
  lines.push(
    `Data is sourced from the [GitHub Security Advisory database](https://github.com/advisories) and refreshed automatically. Last updated **${fmtDate(
      generated_at,
    )}**.`,
  );
  lines.push("");
  lines.push("## At a glance");
  lines.push("");
  lines.push("<CardGrid>");
  lines.push(`  <Card title="Advisories" icon="information">${advisories.length} disclosures tracked</Card>`);
  lines.push(`  <Card title="Bug types" icon="list-format">${orderedTypes.length} categories</Card>`);
  lines.push(
    `  <Card title="Critical / High" icon="warning">${(sevCounts.critical ?? 0) + (sevCounts.high ?? 0)} high-impact</Card>`,
  );
  lines.push(`  <Card title="Window" icon="seti:clock">${window_days} days</Card>`);
  lines.push("</CardGrid>");
  lines.push("");
  lines.push("## Browse by bug type");
  lines.push("");
  lines.push("<CardGrid>");
  for (const [type, list] of orderedTypes) {
    const slug = slugForBugType(type);
    lines.push(
      `  <LinkCard title=${JSON.stringify(`${type} (${list.length})`)} href="../bug-types/${slug}/" />`,
    );
  }
  lines.push("</CardGrid>");
  lines.push("");
  lines.push("## Top affected ecosystems");
  lines.push("");
  lines.push("| Ecosystem | Advisories |");
  lines.push("| --- | --- |");
  for (const [eco, n] of topEco) {
    lines.push(`| ${esc(eco)} | ${n} |`);
  }
  lines.push("");
  await writeFile(resolve(DOCS, "index.mdx"), lines.join("\n"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
