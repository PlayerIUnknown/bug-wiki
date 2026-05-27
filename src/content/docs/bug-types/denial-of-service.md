---
title: "Denial of Service"
description: "59 recently disclosed Denial of Service advisories."
sidebar:
  order: 12
  badge:
    text: "59"
---

**59** advisories classified as **Denial of Service**, disclosed between **2026-05-14** and **2026-05-27**.

Severity breakdown: <span class="sev sev-high">high</span> 25 · <span class="sev sev-moderate">moderate</span> 30 · <span class="sev sev-low">low</span> 4

| Severity | Summary | Package | CVE / GHSA | Published |
| --- | --- | --- | --- | --- |
| <span class="sev sev-high">high</span> | LiquidJS has a memory and render limit bypass via unbounded width padding in `date` filter (strftime) | npm: liquidjs | [CVE-2026-45357](https://github.com/advisories/GHSA-hh27-hf48-9f5q) | 2026-05-27 |
| <span class="sev sev-high">high</span> | IBM Langflow OSS 1.0.0 through 1.9.0 could allow a denial of service due to uncontrolled resource... | — | [CVE-2026-7528](https://github.com/advisories/GHSA-vppx-25hc-f892) | 2026-05-27 |
| <span class="sev sev-high">high</span> | IBM Db2 11.5.0 through 11.5.9, and 12.1.0 through 12.1.4 is vulnerable to a denial of service... | — | [CVE-2026-1718](https://github.com/advisories/GHSA-5xr2-xxr9-mq26) | 2026-05-27 |
| <span class="sev sev-high">high</span> | IBM HTTP Server 8.5, and 9.0 is vulnerable to denial of service in configurations where an... | — | [CVE-2026-8856](https://github.com/advisories/GHSA-48g8-mw8p-w6j7) | 2026-05-26 |
| <span class="sev sev-high">high</span> | An Allocation of Resources Without Limits or Throttling vulnerability in the OPC-UA Server used... | — | [CVE-2025-11482](https://github.com/advisories/GHSA-32cv-rh96-xx2f) | 2026-05-26 |
| <span class="sev sev-high">high</span> | Versions of the package pacote from 11.2.7 are vulnerable to Denial of Service (DoS) via the... | — | [CVE-2026-9496](https://github.com/advisories/GHSA-w4pp-8pjf-rmxw) | 2026-05-26 |
| <span class="sev sev-high">high</span> | Allocation of Resources Without Limits or Throttling vulnerability in benoitc hackney allows... | — | [CVE-2026-47077](https://github.com/advisories/GHSA-76v6-f83q-pxvh) | 2026-05-26 |
| <span class="sev sev-high">high</span> | Mattermost versions 11.6.x &lt;= 11.6.0, 11.5.x &lt;= 11.5.3, 11.4.x &lt;= 11.4.4, 10.11.x &lt;= 10.11.14... | — | [CVE-2026-5308](https://github.com/advisories/GHSA-jmvr-r5hm-fxfr) | 2026-05-26 |
| <span class="sev sev-high">high</span> | aiosend: Deserialization of request body before signature verification (Pre-auth DoS) in webhook handler | pip: aiosend | [GHSA-7m8f-hgjq-8gc9](https://github.com/advisories/GHSA-7m8f-hgjq-8gc9) | 2026-05-22 |
| <span class="sev sev-high">high</span> | Russh: Unchecked CryptoVec allocation and growth handling is reachable | rust: russh-cryptovec | [CVE-2026-46673](https://github.com/advisories/GHSA-g9f8-wqj9-fjw5) | 2026-05-21 |
| <span class="sev sev-high">high</span> | Insufficient Validation of Autoprimary SOA Queries | — | [CVE-2026-42001](https://github.com/advisories/GHSA-mxqj-8r4c-fp83) | 2026-05-21 |
| <span class="sev sev-high">high</span> | Plug: Unbounded buffer accumulation in multipart header parsing causes denial of service | erlang: plug | [CVE-2026-8468](https://github.com/advisories/GHSA-468c-vq7p-gh64) | 2026-05-20 |
| <span class="sev sev-high">high</span> | A flaw was found in 389-ds-base. The get_ldapmessage_controls_ext() function in the LDAP server... | — | [CVE-2026-9064](https://github.com/advisories/GHSA-7r3c-wfgh-x96c) | 2026-05-20 |
| <span class="sev sev-high">high</span> | SQLFluff: Uncontrolled Resource Consumption in SQLFluff Parser | pip: sqlfluff | [CVE-2026-46374](https://github.com/advisories/GHSA-73jc-5mrq-prw7) | 2026-05-19 |
| <span class="sev sev-high">high</span> | SQLFluff: Recursive Stack Overflow in Parser | pip: sqlfluff | [CVE-2026-46373](https://github.com/advisories/GHSA-wmhf-fqc8-vxhh) | 2026-05-19 |
| <span class="sev sev-high">high</span> | Bandit: Unauthenticated one-shot DoS via `Transfer-Encoding: chunked` | erlang: bandit | [CVE-2026-39803](https://github.com/advisories/GHSA-9q9q-324x-93r2) | 2026-05-19 |
| <span class="sev sev-high">high</span> | Mailpit: Unauthenticated remote memory-exhaustion DoS via unlimited SMTP DATA and /api/v1/send body sizes | go: github.com/axllent/mailpit | [CVE-2026-45713](https://github.com/advisories/GHSA-fpxj-m5q8-fphw) | 2026-05-19 |
| <span class="sev sev-high">high</span> | Denial-of-service due to invalid pointer in the Audio/Video: Web Codecs component. This... | — | [CVE-2026-8968](https://github.com/advisories/GHSA-g34x-mgc7-jqch) | 2026-05-19 |
| <span class="sev sev-high">high</span> | Scriban: array.insert_at index parameter DoS bypasses LoopLimit and LimitToString | nuget: scriban | [GHSA-24c8-4792-22hx](https://github.com/advisories/GHSA-24c8-4792-22hx) | 2026-05-19 |
| <span class="sev sev-high">high</span> | ImageMagick: Infinite Loop in the MIFF decoder can lead to CPU exhaustion | nuget: Magick.NET-Q16-AnyCPU | [CVE-2026-46522](https://github.com/advisories/GHSA-7gg8-qqx7-92g5) | 2026-05-18 |
| <span class="sev sev-high">high</span> | In tinyMQTT commit 6226ade15bd4f97be2d196352e64dd10937c1962 (2024-02-18), the broker mishandles... | — | [CVE-2025-56352](https://github.com/advisories/GHSA-m5jh-ppcv-76xr) | 2026-05-18 |
| <span class="sev sev-high">high</span> | iskorotkov/avro: CPU Exhaustion in Decoder | go: github.com/iskorotkov/avro/v2 | [CVE-2026-46385](https://github.com/advisories/GHSA-w8j3-pq8g-8m7w) | 2026-05-18 |
| <span class="sev sev-high">high</span> | iskorotkov/avro: Denial-of-Service Vulnerability in Decoder | go: github.com/iskorotkov/avro/v2 | [GHSA-mx64-mj3q-7prj](https://github.com/advisories/GHSA-mx64-mj3q-7prj) | 2026-05-18 |
| <span class="sev sev-high">high</span> | WordPress Plugin WPGraphQL 1.3.5 contains a denial of service vulnerability that allows... | — | [CVE-2021-47959](https://github.com/advisories/GHSA-3mgf-xgf9-2wg2) | 2026-05-15 |
| <span class="sev sev-high">high</span> | An issue in Nodemailer smtp_server before v.3.18.3 allows a remote attacker to cause a denial of... | — | [CVE-2026-38728](https://github.com/advisories/GHSA-fv2f-rw9f-v9cm) | 2026-05-15 |
| <span class="sev sev-medium">medium</span> | IBM i 7.6, 7.5, 7.4, and 7.3 s vulnerable to a denial-of-service attack due to uncontrolled... | — | [CVE-2026-6936](https://github.com/advisories/GHSA-r635-g5rf-pcvw) | 2026-05-27 |
| <span class="sev sev-medium">medium</span> | IBM Db2 11.5.0 through 11.5.9, and 12.1.0 through 12.1.4 is vulnerable to a denial of service... | — | [CVE-2026-6051](https://github.com/advisories/GHSA-xfpq-g5f8-6gqr) | 2026-05-27 |
| <span class="sev sev-medium">medium</span> | IBM Db2 11.5.0 through 11.5.9, and 12.1.0 through 12.1.4 is vulnerable to running out of memory... | — | [CVE-2026-6052](https://github.com/advisories/GHSA-gpjv-6r8h-vp58) | 2026-05-27 |
| <span class="sev sev-medium">medium</span> | IBM Db2 11.5.0 through 11.5.9, and 12.1.0 through 12.1.4 is vulnerable to a denial of service... | — | [CVE-2026-6053](https://github.com/advisories/GHSA-2j7q-r439-8qqq) | 2026-05-27 |
| <span class="sev sev-medium">medium</span> | IBM WebSphere Application Server - Liberty 19.0.0.7 through 26.0.0.5 and IBM WebSphere... | — | [CVE-2026-4410](https://github.com/advisories/GHSA-crfv-r2fv-7458) | 2026-05-27 |
| <span class="sev sev-medium">medium</span> | The Appointment Booking Calendar — Simply Schedule Appointments Booking Plugin plugin for... | — | [CVE-2026-7493](https://github.com/advisories/GHSA-599f-5f93-g6j8) | 2026-05-27 |
| <span class="sev sev-medium">medium</span> | LiquidJS has a renderLimit DoS guard bypass via empty `{% for %}` body | npm: liquidjs | [CVE-2026-44645](https://github.com/advisories/GHSA-8xx9-69p8-7jp3) | 2026-05-27 |
| <span class="sev sev-medium">medium</span> | A maliciously crafted WRL file, when parsed through Autodesk 3ds Max, can cause a Stack... | — | [CVE-2026-7453](https://github.com/advisories/GHSA-jxh4-3xvg-j3fm) | 2026-05-26 |
| <span class="sev sev-medium">medium</span> | HP ENVY 5000 series printers VERBASPP1N003.2237A.00 do not properly manage concurrent TCP... | — | [CVE-2026-42626](https://github.com/advisories/GHSA-wghp-f8qf-wg62) | 2026-05-26 |
| <span class="sev sev-medium">medium</span> | Mattermost versions 11.6.x &lt;= 11.6.0, 11.5.x &lt;= 11.5.2, 11.5.x &lt;= 11.5.3, 11.4.x &lt;= 11.4.4, 10.11... | — | [CVE-2026-5755](https://github.com/advisories/GHSA-37j2-3vv8-cf24) | 2026-05-26 |
| <span class="sev sev-medium">medium</span> | NocoDB: Missing File Size Enforcement in Upload-by-URL Allows Denial of Service via Disk Exhaustion | npm: nocodb | [CVE-2026-46551](https://github.com/advisories/GHSA-99vc-2jx2-688p) | 2026-05-21 |
| <span class="sev sev-medium">medium</span> | The CSP report endpoint intended to limit logged CSP reports to 1 KB but incorrectly allowed... | — | [CVE-2026-9137](https://github.com/advisories/GHSA-gfvj-j222-m85v) | 2026-05-20 |
| <span class="sev sev-medium">medium</span> | Allocation of resources without limits or throttling vulnerability in Progress Software MOVEit... | — | [CVE-2026-8488](https://github.com/advisories/GHSA-rcwv-f9jp-p684) | 2026-05-20 |
| <span class="sev sev-medium">medium</span> | Allocation of resources without limits or throttling vulnerability in Progress Software MOVEit... | — | [CVE-2026-8486](https://github.com/advisories/GHSA-3rgf-7jf4-5qfc) | 2026-05-20 |
| <span class="sev sev-medium">medium</span> | Microsoft Defender Denial of Service Vulnerability | — | [CVE-2026-45498](https://github.com/advisories/GHSA-8gp3-pghr-6wxp) | 2026-05-20 |
| <span class="sev sev-medium">medium</span> | NVIDIA Triton Inference Server contains a vulnerability in the DALI backend, where an attacker... | — | [CVE-2026-24215](https://github.com/advisories/GHSA-f637-j435-xwhv) | 2026-05-20 |
| <span class="sev sev-medium">medium</span> | FPDI: Memory Exhaustion and Endless Loop in FPDI leads to Denial of Service | composer: setasign/fpdi | [CVE-2026-45802](https://github.com/advisories/GHSA-2mgw-7q6p-8grg) | 2026-05-19 |
| <span class="sev sev-medium">medium</span> | protobufjs: Denial of Service via unbounded recursive JSON descriptor expansion | npm: protobufjs | [CVE-2026-45740](https://github.com/advisories/GHSA-jggg-4jg4-v7c6) | 2026-05-19 |
| <span class="sev sev-medium">medium</span> | Technitium DNS Server aggressively tries to fetch missing RRSIG records or mismatched DNSKEY... | — | [CVE-2026-45557](https://github.com/advisories/GHSA-vpfg-gc96-vg45) | 2026-05-19 |
| <span class="sev sev-medium">medium</span> | Uncontrolled Recursion vulnerability in Samsung Open Source Escargot allows Excessive Allocation.... | — | [CVE-2026-47317](https://github.com/advisories/GHSA-rmj6-ch86-hm24) | 2026-05-19 |
| <span class="sev sev-medium">medium</span> | Uncontrolled Recursion vulnerability in Samsung Open Source Escargot allows Oversized Serialized... | — | [CVE-2026-47309](https://github.com/advisories/GHSA-8r93-f22g-x9vj) | 2026-05-19 |
| <span class="sev sev-medium">medium</span> | ImageMagick: Stack overflow in fx operation | nuget: Magick.NET-Q16-AnyCPU | [CVE-2026-46557](https://github.com/advisories/GHSA-rcr6-g7jc-f57g) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | ImageMagick: Policy Bypass in MNG coder could | nuget: Magick.NET-Q16-AnyCPU | [CVE-2026-45664](https://github.com/advisories/GHSA-g5mf-wqq5-vwg6) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | NiceGUI: Unauthenticated log-volume denial of service in dynamic resource routes | pip: nicegui | [CVE-2026-45554](https://github.com/advisories/GHSA-pq7c-x8g4-rvp6) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | OpenTelemetry eBPF Instrumentation: CappedConcurrentHashMap leaks keys after removals | go: go.opentelemetry.io/obi | [CVE-2026-45682](https://github.com/advisories/GHSA-962q-hwm5-52x5) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | OpenTelemetry eBPF Instrumentation: Unbounded BPF internal metrics replay can exhaust CPU | go: go.opentelemetry.io/obi | [CVE-2026-45680](https://github.com/advisories/GHSA-89c6-vpcj-7vj4) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | ImageMagick: Policy Bypass in PSD decoder | nuget: Magick.NET-Q16-AnyCPU | [CVE-2026-45031](https://github.com/advisories/GHSA-cwpj-h54c-xjpx) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | brace-expansion: Large numeric range defeats documented `max` DoS protection | npm: brace-expansion | [CVE-2026-45149](https://github.com/advisories/GHSA-jxxr-4gwj-5jf2) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | Mattermost versions 11.5.x &lt;= 11.5.1, 10.11.x &lt;= 10.11.13, 11.4.x &lt;= 11.4.3 fail to limit the... | — | [CVE-2026-2325](https://github.com/advisories/GHSA-m3p3-8frq-q7qh) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | Stack exhaustion vulnerability in the MongoDB PHP driver can cause application crashes when... | — | [CVE-2026-6811](https://github.com/advisories/GHSA-vc69-vr6f-4x67) | 2026-05-15 |
| <span class="sev sev-low">low</span> | twig/intl-extra: Unbounded formatter memoisation in keyed on template-controlled arguments | composer: twig/intl-extra | [CVE-2026-46629](https://github.com/advisories/GHSA-35wc-cvqg-78fp) | 2026-05-21 |
| <span class="sev sev-low">low</span> | NocoDB: Attachment Size Limit Bypass via Upload-by-URL | npm: nocodb | [CVE-2026-46553](https://github.com/advisories/GHSA-8rwr-f68v-cvw6) | 2026-05-21 |
| <span class="sev sev-low">low</span> | An unbounded memory reallocation in the charset conversion code in Netatalk 2.0.0 through 4.4.2... | — | [CVE-2026-44070](https://github.com/advisories/GHSA-vmvv-qm72-v4fg) | 2026-05-21 |
| <span class="sev sev-low">low</span> | A vulnerability was determined in vercel ai up to 3.0.97. The impacted element is the function... | — | [CVE-2026-8769](https://github.com/advisories/GHSA-866g-f22w-33x8) | 2026-05-18 |
