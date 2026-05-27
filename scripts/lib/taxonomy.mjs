// Normalizes the many ways sources describe a vulnerability into a single
// recognizable "bug type" bucket used to group reports in the wiki.
//
// Sources vary: HackerOne exposes weakness names like
// "Cross-site Scripting (XSS) - Stored" or "Improper Access Control - Generic";
// PentesterLand uses free-text tags like "IDOR", "SSRF", "RCE"; some feeds
// give a numeric "CWE-89". We match against all of these.

// Ordered list of [matcher, bugType]. First match wins, so put the most
// specific patterns first. Matchers run against a lowercased weakness string.
const RULES = [
  [/sql\s*injection|sqli|blind sql/, "SQL Injection"],
  [/cross[-\s]?site scripting|xss/, "Cross-Site Scripting (XSS)"],
  [/server[-\s]?side request forgery|ssrf/, "Server-Side Request Forgery (SSRF)"],
  [/cross[-\s]?site request forgery|csrf/, "Cross-Site Request Forgery (CSRF)"],
  [/server[-\s]?side template injection|ssti|template injection/, "Template Injection"],
  [/\bxxe\b|xml external entit/, "XML External Entities (XXE)"],
  [/insecure deserialization|deserializ/, "Insecure Deserialization"],
  [/command injection|os command|shell injection/, "Command Injection"],
  [/code injection|remote code execution|\brce\b|arbitrary code/, "Remote Code Execution / Code Injection"],
  [/insecure direct object reference|\bidor\b/, "Insecure Direct Object Reference (IDOR)"],
  [/path traversal|directory traversal|lfi|local file inclusion|file inclusion/, "Path Traversal / File Inclusion"],
  [/(unrestricted )?file upload/, "Unrestricted File Upload"],
  [/open redirect/, "Open Redirect"],
  [/request smuggling|response splitting|desync/, "HTTP Request Smuggling"],
  [/prototype pollution/, "Prototype Pollution"],
  [/subdomain takeover/, "Subdomain Takeover"],
  [/clickjack|ui redress/, "Clickjacking"],
  [/\bcors\b|cross[-\s]?origin resource sharing/, "CORS Misconfiguration"],
  [/privilege escalation|priv\s*esc/, "Privilege Escalation"],
  [/improper access control|access control|authoriz|missing function level|\bbola\b|\bbac\b/, "Broken Access Control"],
  [/authentication|auth bypass|2fa|mfa|otp|login|credential|password reset/, "Authentication"],
  [/session (management|fixation)|session token|cookie/, "Session Management"],
  [/business logic|logic (error|flaw)/, "Business Logic"],
  [/information disclosure|info disclosure|sensitive (data|information)|data exposure|memory leak|information exposure/, "Information Disclosure"],
  [/memory corruption|buffer overflow|use[-\s]?after[-\s]?free|out[-\s]?of[-\s]?bounds|double free|heap|stack overflow/, "Memory Corruption"],
  [/integer overflow|integer underflow/, "Integer Overflow"],
  [/race condition|toctou|time[-\s]?of[-\s]?check/, "Race Condition"],
  [/denial of service|\bdos\b|resource exhaustion|redos/, "Denial of Service"],
  [/cryptograph|weak (hash|cipher|encryption)|insecure randomness/, "Cryptographic Issues"],
  [/\bssrf\b/, "Server-Side Request Forgery (SSRF)"],
  [/\bsmtp\b|email spoof|header injection/, "Injection (Other)"],
  [/injection/, "Injection (Other)"],
  [/oauth|\bsso\b|saml|\bjwt\b/, "OAuth / SSO"],
  [/misconfiguration|security misconfig/, "Misconfiguration"],
];

// Fallback map for sources that only provide a numeric CWE id.
const CWE_ID = {
  "CWE-79": "Cross-Site Scripting (XSS)",
  "CWE-89": "SQL Injection",
  "CWE-78": "Command Injection",
  "CWE-77": "Command Injection",
  "CWE-94": "Remote Code Execution / Code Injection",
  "CWE-918": "Server-Side Request Forgery (SSRF)",
  "CWE-352": "Cross-Site Request Forgery (CSRF)",
  "CWE-22": "Path Traversal / File Inclusion",
  "CWE-98": "Path Traversal / File Inclusion",
  "CWE-434": "Unrestricted File Upload",
  "CWE-601": "Open Redirect",
  "CWE-502": "Insecure Deserialization",
  "CWE-611": "XML External Entities (XXE)",
  "CWE-639": "Insecure Direct Object Reference (IDOR)",
  "CWE-285": "Broken Access Control",
  "CWE-862": "Broken Access Control",
  "CWE-863": "Broken Access Control",
  "CWE-287": "Authentication",
  "CWE-306": "Authentication",
  "CWE-200": "Information Disclosure",
  "CWE-444": "HTTP Request Smuggling",
  "CWE-1321": "Prototype Pollution",
  "CWE-362": "Race Condition",
  "CWE-400": "Denial of Service",
};

const UNCATEGORIZED = "Other / Uncategorized";

/**
 * Resolve a bug type from a free-text weakness string and/or CWE id(s).
 * @param {string|null|undefined} weakness  e.g. "Cross-site Scripting (XSS) - Stored"
 * @param {string[]=} cweIds                e.g. ["CWE-79"]
 * @returns {string}
 */
export function classifyBugType(weakness, cweIds = []) {
  const text = String(weakness || "").toLowerCase();
  if (text) {
    for (const [re, label] of RULES) {
      if (re.test(text)) return label;
    }
  }
  for (const id of cweIds || []) {
    const m = CWE_ID[String(id).toUpperCase().trim()];
    if (m) return m;
  }
  return UNCATEGORIZED;
}

/** Stable, URL-safe slug for a bug-type label. */
export function slugForBugType(label) {
  return label
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export { UNCATEGORIZED };
