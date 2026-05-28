// Redact common secret formats from untrusted external text (researcher
// writeups, hacktivity summaries) before it is written to disk. The intent
// is to satisfy GitHub push protection and keep stale-but-real credentials
// out of this repo, not to be a comprehensive DLP.

const PATTERNS = [
  // AWS access key id family (AKIA/ASIA/AGPA/AROA/AIPA/ANPA/ANVA/ASCA + 16)
  [/\b(?:AKIA|ASIA|AGPA|AROA|AIPA|ANPA|ANVA|ASCA)[0-9A-Z]{16}\b/g, "[REDACTED-AWS-KEY-ID]"],
  // GitHub personal / OAuth / server / refresh tokens
  [/\bgh[pousr]_[A-Za-z0-9]{30,}\b/g, "[REDACTED-GITHUB-TOKEN]"],
  // Slack tokens
  [/\bxox[abprs]-[A-Za-z0-9-]{10,}\b/g, "[REDACTED-SLACK-TOKEN]"],
  // Google API keys
  [/\bAIza[0-9A-Za-z_-]{35}\b/g, "[REDACTED-GOOGLE-KEY]"],
  // Stripe live keys
  [/\bsk_live_[0-9a-zA-Z]{20,}\b/g, "[REDACTED-STRIPE-KEY]"],
  // JWTs (header.payload.signature)
  [/\beyJ[A-Za-z0-9_=-]{8,}\.[A-Za-z0-9_=-]{8,}\.[A-Za-z0-9_=-]{4,}\b/g, "[REDACTED-JWT]"],
  // JSON-shaped credential fields (AWS metadata service style, etc.)
  [
    /"(SecretAccessKey|SessionToken|AccessKeyId|Token|password|access_token|refresh_token|client_secret|api_key)"(\s*:\s*")[^"]+"/gi,
    '"$1"$2[REDACTED]"',
  ],
  // INI / env style: key = value or key: value
  [
    /\b(aws_secret_access_key|aws_session_token|aws_access_key_id|secret_access_key|session_token|api[-_ ]?key|api[-_ ]?token|password|client_secret)\s*[:=]\s*[^\s"'`,;]+/gi,
    "$1=[REDACTED]",
  ],
];

export function redact(text) {
  if (!text) return text;
  let s = String(text);
  for (const [re, repl] of PATTERNS) s = s.replace(re, repl);
  return s;
}
