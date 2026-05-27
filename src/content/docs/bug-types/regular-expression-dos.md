---
title: "Regular Expression DoS (ReDoS)"
description: "5 recently disclosed Regular Expression DoS (ReDoS) advisories."
sidebar:
  order: 29
  badge:
    text: "5"
---

**5** advisories classified as **Regular Expression DoS (ReDoS)**, disclosed between **2026-05-16** and **2026-05-27**.

Severity breakdown: <span class="sev sev-high">high</span> 4 · <span class="sev sev-moderate">moderate</span> 1

| Severity | Summary | Package | CVE / GHSA | Published |
| --- | --- | --- | --- | --- |
| <span class="sev sev-high">high</span> | LiquidJS Vulnerable to ReDoS via Quadratic Backtracking in `strip_html` Filter Regex | npm: liquidjs | [CVE-2026-45617](https://github.com/advisories/GHSA-r7g9-xpmj-5fcq) | 2026-05-27 |
| <span class="sev sev-high">high</span> | Parse Server: Pre-authentication denial of service via client version header regex backtracking | npm: parse-server | [CVE-2026-47138](https://github.com/advisories/GHSA-38m6-82c8-4xfm) | 2026-05-23 |
| <span class="sev sev-high">high</span> | HAPI FHIR: ReDoS via FHIRPath matches()/replaceMatches() in FHIR Validator HTTP Endpoint | maven: ca.uhn.hapi.fhir:org.hl7.fhir.dstu2 | [CVE-2026-45367](https://github.com/advisories/GHSA-3653-68v6-rq57) | 2026-05-18 |
| <span class="sev sev-high">high</span> | multiparty vulnerable to ReDoS via filename parsing | npm: multiparty | [CVE-2026-8159](https://github.com/advisories/GHSA-65x3-rw7q-gx94) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | Internationalized Domain Names in Applications (IDNA): Specially crafted inputs to idna.encode() can bypass CVE-2024-3651 fix | pip: idna | [CVE-2026-45409](https://github.com/advisories/GHSA-65pc-fj4g-8rjx) | 2026-05-19 |
