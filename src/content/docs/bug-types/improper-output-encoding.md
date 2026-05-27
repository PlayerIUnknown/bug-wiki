---
title: "Improper Output Encoding"
description: "4 recently disclosed Improper Output Encoding advisories."
sidebar:
  order: 33
  badge:
    text: "4"
---

**4** advisories classified as **Improper Output Encoding**, disclosed between **2026-05-14** and **2026-05-27**.

Severity breakdown: <span class="sev sev-moderate">moderate</span> 1 · <span class="sev sev-low">low</span> 3

| Severity | Summary | Package | CVE / GHSA | Published |
| --- | --- | --- | --- | --- |
| <span class="sev sev-medium">medium</span> | CarrierWave has a denylisted_content_type bypass via Unescaped Regex Metacharacters | rubygems: carrierwave | [CVE-2026-44587](https://github.com/advisories/GHSA-7g26-2qgj-chfg) | 2026-05-27 |
| <span class="sev sev-low">low</span> | Twig: HTML-output filters in twig/* extras incorrectly declared `is_safe =&gt; ['all']` | composer: twig/markdown-extra | [CVE-2026-46637](https://github.com/advisories/GHSA-jv8m-2544-3pg3) | 2026-05-21 |
| <span class="sev sev-low">low</span> | Twig: The `spaceless` filter implicitly marks its output as safe | composer: twig/twig | [CVE-2026-46628](https://github.com/advisories/GHSA-4j38-f5cw-54h7) | 2026-05-21 |
| <span class="sev sev-low">low</span> | go-git: Improper single-quote escaping in go-git SSH transport | go: github.com/go-git/go-git/v5 | [CVE-2026-45570](https://github.com/advisories/GHSA-m7cr-m3pv-hgrp) | 2026-05-19 |
