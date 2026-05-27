// Reads data/reports.json and generates the wiki content:
//   - src/content/docs/index.mdx        (overview + stats)
//   - src/content/docs/bug-types/*.md   (one page per bug type)
// Run after scripts/fetch-reports.mjs.

import { writeFile, mkdir, rm, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { slugForBugType } from "./lib/taxonomy.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DATA = resolve(ROOT, "data/reports.json");
const DOCS = resolve(ROOT, "src/content/docs");
const BUG_DIR = resolve(DOCS, "bug-types");

const SEV_ORDER = { critical: 0, high: 1, medium: 2, low: 3, none: 4, unknown: 5 };

// Escape untrusted external text for a Markdown table cell.
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, " ")
    .trim();
}

const sevPill = (s) => {
  const v = (s || "unknown").toLowerCase();
  return `<span class="sev sev-${v}">${v}</span>`;
};
const fmtDate = (iso) => (iso ? iso.slice(0, 10) : "—");
const fmtBounty = (b) => (typeof b === "number" && b > 0 ? `$${b.toLocaleString("en-US")}` : "—");

function reportTitle(r) {
  const t = esc(r.title || r.url || "Report");
  return r.url ? `[${t}](${r.url})` : t;
}

function countBy(list, fn) {
  const m = {};
  for (const x of list) {
    const k = fn(x);
    if (k) m[k] = (m[k] ?? 0) + 1;
  }
  return m;
}

function severitySummaryLine(sevCounts) {
  const parts = ["critical", "high", "medium", "low"]
    .filter((s) => sevCounts[s])
    .map((s) => `${sevPill(s)} ${sevCounts[s]}`);
  return parts.length ? `Severity breakdown: ${parts.join(" · ")}` : "";
}

async function main() {
  if (!existsSync(DATA)) {
    throw new Error(`Missing ${DATA}. Run "npm run fetch" first.`);
  }
  const { reports, generated_at, platforms } = JSON.parse(await readFile(DATA, "utf8"));

  const dates = reports.map((r) => r.published_at).filter(Boolean).sort();
  const coverage = {
    oldest: dates.length ? dates[0].slice(0, 10) : "—",
    newest: dates.length ? dates[dates.length - 1].slice(0, 10) : "—",
  };

  // Group by bug type.
  const groups = new Map();
  for (const r of reports) {
    if (!groups.has(r.bug_type)) groups.set(r.bug_type, []);
    groups.get(r.bug_type).push(r);
  }
  for (const list of groups.values()) {
    list.sort((a, b) => {
      const s = (SEV_ORDER[a.severity] ?? 5) - (SEV_ORDER[b.severity] ?? 5);
      if (s !== 0) return s;
      return Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0) || 0;
    });
  }
  const orderedTypes = [...groups.entries()].sort((a, b) => b[1].length - a[1].length);

  await rm(BUG_DIR, { recursive: true, force: true });
  await mkdir(BUG_DIR, { recursive: true });

  let order = 0;
  for (const [type, list] of orderedTypes) {
    order += 1;
    const sevCounts = countBy(list, (r) => r.severity);
    const lines = [
      "---",
      `title: ${JSON.stringify(type)}`,
      `description: ${JSON.stringify(`${list.length} disclosed ${type} reports.`)}`,
      "sidebar:",
      `  order: ${order}`,
      "  badge:",
      `    text: "${list.length}"`,
      "---",
      "",
      `**${list.length}** disclosed reports classified as **${type}**.`,
      "",
      severitySummaryLine(sevCounts),
      "",
      "| Severity | Report | Program | Researcher | Bounty | Platform | Disclosed |",
      "| --- | --- | --- | --- | --- | --- | --- |",
    ];
    for (const r of list) {
      lines.push(
        `| ${sevPill(r.severity)} | ${reportTitle(r)} | ${esc(r.program) || "—"} | ${
          esc(r.researcher) || "—"
        } | ${fmtBounty(r.bounty)} | ${esc(r.platform)} | ${fmtDate(r.published_at)} |`,
      );
    }
    lines.push("");
    await writeFile(resolve(BUG_DIR, `${slugForBugType(type)}.md`), lines.join("\n"));
  }

  await writeIndex({ reports, generated_at, platforms, coverage, orderedTypes });
  console.log(`[generate] ${reports.length} reports across ${orderedTypes.length} bug types.`);
}

async function writeIndex({ reports, generated_at, platforms, coverage, orderedTypes }) {
  const sevCounts = countBy(reports, (r) => r.severity);
  const platCounts = countBy(reports, (r) => r.platform);
  const topPrograms = Object.entries(countBy(reports, (r) => r.program))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);
  const totalBounty = reports.reduce((s, r) => s + (r.bounty || 0), 0);

  const lines = [
    "---",
    "title: Overview",
    `description: ${JSON.stringify(
      "Recently disclosed bug-bounty reports and security research, grouped by bug type.",
    )}`,
    "---",
    "",
    "import { Card, CardGrid, LinkCard } from '@astrojs/starlight/components';",
    "",
    `**Bug Wiki** aggregates real, publicly disclosed bug-bounty reports and security research from across platforms — HackerOne, PentesterLand, Bugcrowd, Intigriti and independent research — grouped by bug type. This snapshot tracks **${reports.length}** reports disclosed between **${coverage.oldest}** and **${coverage.newest}**, across platforms: ${platforms.join(", ")}.`,
    "",
    `Refreshed automatically from public disclosure feeds. Last updated **${fmtDate(generated_at)}**.`,
    "",
    "## At a glance",
    "",
    "<CardGrid>",
    `  <Card title="Reports" icon="information">${reports.length} disclosed</Card>`,
    `  <Card title="Bug types" icon="list-format">${orderedTypes.length} categories</Card>`,
    `  <Card title="Critical / High" icon="warning">${(sevCounts.critical ?? 0) + (sevCounts.high ?? 0)}</Card>`,
    `  <Card title="Bounties tracked" icon="approve-check">$${totalBounty.toLocaleString("en-US")}</Card>`,
    "</CardGrid>",
    "",
    "## Browse by bug type",
    "",
    "<CardGrid>",
    ...orderedTypes.map(
      ([type, list]) =>
        `  <LinkCard title=${JSON.stringify(`${type} (${list.length})`)} href="../bug-types/${slugForBugType(type)}/" />`,
    ),
    "</CardGrid>",
    "",
    "## Reports by platform",
    "",
    "| Platform | Reports |",
    "| --- | --- |",
    ...Object.entries(platCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([p, n]) => `| ${esc(p)} | ${n} |`),
    "",
    "## Most-reported programs",
    "",
    "| Program | Reports |",
    "| --- | --- |",
    ...topPrograms.map(([p, n]) => `| ${esc(p)} | ${n} |`),
    "",
  ];
  await writeFile(resolve(DOCS, "index.mdx"), lines.join("\n"));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
