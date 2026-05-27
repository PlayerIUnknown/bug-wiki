// Maps CWE identifiers to human-friendly "bug type" buckets used to group
// advisories in the wiki. The goal is recognizable vulnerability classes a
// security researcher would actually search for, not raw CWE numbers.

/** @type {Record<string, string>} CWE id (e.g. "CWE-79") -> bug type label. */
const CWE_TO_BUG_TYPE = {
  // Cross-Site Scripting
  "CWE-79": "Cross-Site Scripting (XSS)",
  "CWE-80": "Cross-Site Scripting (XSS)",
  "CWE-83": "Cross-Site Scripting (XSS)",
  "CWE-87": "Cross-Site Scripting (XSS)",

  // SQL Injection
  "CWE-89": "SQL Injection",
  "CWE-564": "SQL Injection",

  // Command Injection
  "CWE-77": "Command Injection",
  "CWE-78": "Command Injection",

  // Code Injection
  "CWE-94": "Code Injection",
  "CWE-95": "Code Injection",
  "CWE-96": "Code Injection",
  "CWE-1336": "Template Injection",
  "CWE-917": "Template Injection",

  // Other injection
  "CWE-74": "Injection (Other)",
  "CWE-75": "Injection (Other)",
  "CWE-90": "Injection (Other)",
  "CWE-91": "Injection (Other)",
  "CWE-93": "Injection (Other)",
  "CWE-943": "Injection (Other)",

  // Path Traversal / File handling
  "CWE-22": "Path Traversal",
  "CWE-23": "Path Traversal",
  "CWE-24": "Path Traversal",
  "CWE-25": "Path Traversal",
  "CWE-26": "Path Traversal",
  "CWE-27": "Path Traversal",
  "CWE-28": "Path Traversal",
  "CWE-29": "Path Traversal",
  "CWE-36": "Path Traversal",
  "CWE-73": "Path Traversal",
  "CWE-434": "Unrestricted File Upload",
  "CWE-98": "File Inclusion",

  // SSRF
  "CWE-918": "Server-Side Request Forgery (SSRF)",

  // CSRF
  "CWE-352": "Cross-Site Request Forgery (CSRF)",

  // Open Redirect
  "CWE-601": "Open Redirect",

  // XXE / XML
  "CWE-611": "XML External Entities (XXE)",
  "CWE-776": "XML External Entities (XXE)",
  "CWE-827": "XML External Entities (XXE)",

  // Deserialization
  "CWE-502": "Insecure Deserialization",

  // Authentication
  "CWE-287": "Authentication",
  "CWE-306": "Authentication",
  "CWE-307": "Authentication",
  "CWE-288": "Authentication",
  "CWE-294": "Authentication",
  "CWE-384": "Session Management",
  "CWE-613": "Session Management",
  "CWE-620": "Authentication",
  "CWE-640": "Authentication",
  "CWE-798": "Hard-coded Credentials",
  "CWE-259": "Hard-coded Credentials",

  // Authorization / Access control
  "CWE-285": "Authorization & Access Control",
  "CWE-862": "Authorization & Access Control",
  "CWE-863": "Authorization & Access Control",
  "CWE-639": "Insecure Direct Object Reference (IDOR)",
  "CWE-732": "Authorization & Access Control",
  "CWE-269": "Privilege Escalation",
  "CWE-266": "Privilege Escalation",
  "CWE-668": "Authorization & Access Control",
  "CWE-276": "Authorization & Access Control",

  // Information disclosure
  "CWE-200": "Information Disclosure",
  "CWE-209": "Information Disclosure",
  "CWE-532": "Information Disclosure",
  "CWE-538": "Information Disclosure",
  "CWE-359": "Information Disclosure",

  // SSRF-adjacent / request smuggling
  "CWE-444": "HTTP Request Smuggling",

  // Denial of Service
  "CWE-400": "Denial of Service",
  "CWE-770": "Denial of Service",
  "CWE-405": "Denial of Service",
  "CWE-409": "Denial of Service",
  "CWE-1333": "Regular Expression DoS (ReDoS)",
  "CWE-674": "Denial of Service",
  "CWE-834": "Denial of Service",

  // Memory safety
  "CWE-119": "Memory Safety",
  "CWE-120": "Memory Safety",
  "CWE-121": "Memory Safety",
  "CWE-122": "Memory Safety",
  "CWE-125": "Memory Safety",
  "CWE-787": "Memory Safety",
  "CWE-416": "Memory Safety",
  "CWE-415": "Memory Safety",
  "CWE-476": "Memory Safety",
  "CWE-190": "Integer Overflow",
  "CWE-191": "Integer Overflow",
  "CWE-369": "Memory Safety",

  // Cryptography
  "CWE-327": "Cryptographic Issues",
  "CWE-326": "Cryptographic Issues",
  "CWE-328": "Cryptographic Issues",
  "CWE-330": "Cryptographic Issues",
  "CWE-338": "Cryptographic Issues",
  "CWE-347": "Cryptographic Issues",
  "CWE-916": "Cryptographic Issues",

  // Race conditions
  "CWE-362": "Race Condition",
  "CWE-367": "Race Condition",

  // Prototype pollution
  "CWE-1321": "Prototype Pollution",
  "CWE-915": "Prototype Pollution",

  // Input validation / misc
  "CWE-20": "Improper Input Validation",
  "CWE-1284": "Improper Input Validation",
  "CWE-116": "Improper Output Encoding",
  "CWE-178": "Improper Input Validation",

  // SSTI handled above; type confusion
  "CWE-843": "Type Confusion",
  "CWE-704": "Type Confusion",

  // Redos handled; uncontrolled resource
  "CWE-22 ": "Path Traversal",
};

const UNCATEGORIZED = "Uncategorized";
const OTHER = "Other Weaknesses";

/**
 * Resolve the primary bug type for an advisory from its CWE list.
 * @param {Array<{cwe_id?: string, name?: string}>|undefined} cwes
 * @returns {string}
 */
export function bugTypeForAdvisory(cwes) {
  if (!Array.isArray(cwes) || cwes.length === 0) return UNCATEGORIZED;
  for (const c of cwes) {
    const id = (c?.cwe_id || "").trim();
    if (id && CWE_TO_BUG_TYPE[id]) return CWE_TO_BUG_TYPE[id];
  }
  return OTHER;
}

/**
 * Stable, URL-safe slug for a bug type label.
 * @param {string} label
 */
export function slugForBugType(label) {
  return label
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export { UNCATEGORIZED, OTHER };
