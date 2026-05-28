---
title: "Business Logic"
description: "1 disclosed Business Logic reports."
sidebar:
  order: 15
  badge:
    text: "1"
---

**1** disclosed reports classified as **Business Logic**.

Severity breakdown: <span class="sev sev-high">high</span> 1

### [Any user could upload attachments to pentest scoping form they don't have access to](https://hackerone.com/reports/2450215)

<span class="sev sev-high">high</span> **HackerOne** by hillybott · HackerOne · disclosed 2024-05-15

The root cause of this issue was insufficient access controls implemented in the attachment upload functionality for pentest scoping forms. The endpoint responsible for handling attachment uploads did not properly validate the user's access rights to the specific scoping form, allowing any authenticated user to upload files as long as they had the scoping form ID.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
hello team
in my recent testing i found that any users could upload attachments to any users pentest scoping form without having access to it as long as they have the scope id.
note: before you start you will require two account to test for this bug.
steps to reproduce:
1. create a sandbox
2. go to pentest an start an pentest form
3.copy the pentest form id from the url
4. log in to your second account
5. send the following request
==================================================================================================================
POST /attachments HTTP/2
Host: hackerone.com
Cookie: your cookies
-----------------------------22121373215470710503552942440
Content-Disposition: form-data; name="tracer"

989953fa-5635-43c9-b584-48736d224b15
-----------------------------22121373215470710503552942440
Content-Disposition: form-data; name="context_type"

PentestOpportunity
-----------------------------22121373215470710503552942440
Content-Disposition: form-data; name="file"; filename="does not have a option to change his own permission.png"
Content-Type: image/png

====================================================================================================================
6.from your previous account reload the scoping form and go to review and submit .
7. you will notice that the file have been successfully uploaded.

## Impact

business logic error
could attach malicious files to anyones scoping form.
```

</details>

---
