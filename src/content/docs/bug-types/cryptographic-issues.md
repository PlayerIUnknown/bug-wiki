---
title: "Cryptographic Issues"
description: "12 recently disclosed Cryptographic Issues advisories."
sidebar:
  order: 22
  badge:
    text: "12"
---

**12** advisories classified as **Cryptographic Issues**, disclosed between **2026-05-16** and **2026-05-27**.

Severity breakdown: <span class="sev sev-critical">critical</span> 2 · <span class="sev sev-high">high</span> 4 · <span class="sev sev-moderate">moderate</span> 5 · <span class="sev sev-low">low</span> 1

| Severity | Summary | Package | CVE / GHSA | Published |
| --- | --- | --- | --- | --- |
| <span class="sev sev-critical">critical</span> | Crypt::SaltedHash versions through 0.09 for Perl generate insecure random values for salts. ... | — | [CVE-2026-47372](https://github.com/advisories/GHSA-h295-pfx3-r298) | 2026-05-21 |
| <span class="sev sev-critical">critical</span> | Coder: PKCS#7 signature bypass in Azure instance identity allows unauthenticated agent token theft | go: github.com/coder/coder/v2 | [CVE-2026-46354](https://github.com/advisories/GHSA-6x44-w3xg-hqqf) | 2026-05-19 |
| <span class="sev sev-high">high</span> | The Web-based Management allows a remote low privileged Engineer user to install additional APPs... | — | [CVE-2025-41669](https://github.com/advisories/GHSA-m3wg-2ch3-59m2) | 2026-05-27 |
| <span class="sev sev-high">high</span> | Fedify has an LD-Signature Bypass via JSON-LD Named-Graph Restructuring | npm: @fedify/fedify | [CVE-2026-42462](https://github.com/advisories/GHSA-9rfg-v8g9-9367) | 2026-05-26 |
| <span class="sev sev-high">high</span> | Netatalk 1.5.0 through 4.2.2 uses a broken cryptographic algorithm in the DHCAST128 UAM, which... | — | [CVE-2026-44053](https://github.com/advisories/GHSA-8vhp-c4pr-9rq3) | 2026-05-21 |
| <span class="sev sev-high">high</span> | libcrux-ml-dsa: Signature Verification on AVX2 Platforms Mishandles Edge Case | rust: libcrux-ml-dsa | [GHSA-fhvh-vw7h-9xf3](https://github.com/advisories/GHSA-fhvh-vw7h-9xf3) | 2026-05-19 |
| <span class="sev sev-medium">medium</span> | netty-incubator-codec-ohttp's HPKEContext operations may produce empty byte[] on failures | maven: io.netty.incubator:netty-incubator-codec-ohttp | [CVE-2026-41207](https://github.com/advisories/GHSA-f659-372h-6x3x) | 2026-05-26 |
| <span class="sev sev-medium">medium</span> | Dell PowerFlex Manager, version(s) &lt;=4.6.2, contain(s) a Use of a Broken or Risky Cryptographic... | — | [CVE-2025-46371](https://github.com/advisories/GHSA-6cvj-w99f-98mh) | 2026-05-26 |
| <span class="sev sev-medium">medium</span> | Netatalk 2.0.0 through 4.4.2 generates AFP session tokens derived from predictable process IDs,... | — | [CVE-2026-44054](https://github.com/advisories/GHSA-q5xh-737m-h26f) | 2026-05-21 |
| <span class="sev sev-medium">medium</span> | Sulu: Weak Cryptographical usage for API Key generation and Reset Tokens | composer: sulu/sulu | [CVE-2026-45701](https://github.com/advisories/GHSA-7fv8-6pp7-6h85) | 2026-05-18 |
| <span class="sev sev-medium">medium</span> | A flaw has been found in opensourcepos Open Source Point of Sale up to 3.4.2. Impacted is the... | — | [CVE-2026-8803](https://github.com/advisories/GHSA-2gcj-979q-prrq) | 2026-05-18 |
| <span class="sev sev-low">low</span> | ImageMagick: Information Disclosure in PasskeyEncipherImage via AES-CTR nonce reuse | nuget: Magick.NET-Q16-AnyCPU | [GHSA-qv2q-c278-pch5](https://github.com/advisories/GHSA-qv2q-c278-pch5) | 2026-05-21 |
