// Minimal HTML-to-text extractor for embedding remote writeup content.
// Not a real readability engine — strips scripts/styles/nav and picks the
// most article-like region, then converts tags to whitespace. Good enough
// for static blogs (most personal/research write-ups); JS-rendered sites
// like Medium can return very little useful text and are best-effort.

const MAX_LEN = 12000;

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&hellip;/g, "…")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));
}

function pickContentRegion(s) {
  // Prefer the most specific article container available.
  const tags = ["article", "main", "[role=\"main\"]", "div.post", "div.entry-content"];
  for (const t of tags) {
    const re = new RegExp(`<${t.split(/[.\[]/)[0]}\\b[^>]*>([\\s\\S]*?)</${t.split(/[.\[]/)[0]}>`, "i");
    const m = s.match(re);
    if (m && m[1].length > 400) return m[1];
  }
  const body = s.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  return body ? body[1] : s;
}

export function extractArticleText(html) {
  if (!html) return "";
  let s = String(html);
  // Drop chunks that almost never contain article text.
  s = s
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
    .replace(/<header[\s\S]*?<\/header>/gi, " ")
    .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
    .replace(/<aside[\s\S]*?<\/aside>/gi, " ")
    .replace(/<form[\s\S]*?<\/form>/gi, " ");

  let region = pickContentRegion(s);
  // Convert block-ish tags to newlines so paragraph structure survives.
  region = region.replace(/<\/(p|div|li|h[1-6]|br|tr)>/gi, "\n");
  // Strip remaining tags.
  region = region.replace(/<[^>]+>/g, " ");
  region = decodeEntities(region);
  // Collapse whitespace but preserve paragraph breaks.
  region = region.replace(/[ \t\f\v]+/g, " ").replace(/\n[ \t]+/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (region.length > MAX_LEN) region = region.slice(0, MAX_LEN).trimEnd() + "\n… [truncated]";
  return region;
}
