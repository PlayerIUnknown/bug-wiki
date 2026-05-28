---
title: "Insecure Direct Object Reference (IDOR)"
description: "10 disclosed Insecure Direct Object Reference (IDOR) reports."
sidebar:
  order: 4
  badge:
    text: "10"
---

**10** disclosed reports classified as **Insecure Direct Object Reference (IDOR)**.

Severity breakdown: <span class="sev sev-critical">critical</span> 9 · <span class="sev sev-high">high</span> 1

### [Authentication Bypass in Subscription Management Endpoint](https://hackerone.com/reports/3417162)

<span class="sev sev-critical">critical</span> **lemlist** by 0hmz · HackerOne · disclosed 2025-11-17

A vulnerability was identified in the subscription management functionality that allowed unauthorized access to customer billing information. The issue stemmed from insufficient authentication and authorization controls on an API endpoint. The vulnerability was classified as an Insecure Direct Object Reference (IDOR) vulnerability, where customer identifiers could be manipulated to access other users' data. The vulnerability has been promptly addressed and fixed by the development team.

---

### [Sale cancellations from other sellers without restrictions](https://hackerone.com/reports/2495989)

<span class="sev sev-critical">critical</span> **MercadoLibre** by capablanca0 · HackerOne · disclosed 2025-03-06

The summary is as follows:

A vulnerability was reported that allowed sale cancellations from other sellers without restrictions. The issue was acknowledged and addressed by MercadoLibre.

---

### [█████████ when adding branches to your account](https://hackerone.com/reports/2756402)

<span class="sev sev-critical">critical</span> **Mars** by kh4rish34v3n · HackerOne · disclosed 2024-11-26

A vulnerability was identified in the branch addition functionality of the Royal Canin specialized channel website. The issue was classified as an Insecure Direct Object Reference (IDOR) vulnerability, which allowed unauthorized users to add branches to any account by manipulating the customer's routing number (RUT) in the request parameter.

---

### [IDOR at mtnmobad.mtnbusiness.com.ng leads to PII leakage.](https://hackerone.com/reports/1773609)

<span class="sev sev-critical">critical</span> **MTN Group** by hazemhussien99 · HackerOne · disclosed 2024-10-05

The IDOR vulnerability at mtnmobad.mtnbusiness.com.ng allowed the personal information of users, such as their phone numbers and account details, to be accessed by an attacker who knew the user's email address. The vulnerable request was a POST to the /app/getUserNotes endpoint, which accepted the user's email in the request body and returned the sensitive personal information.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
## Summary:
Hello team, i found an IDOR at `https://mtnmobad.mtnbusiness.com.ng/` that allows an attacker to enumerate data such as personal phone number and and account information justt from knowing the email.

The vulnerable request is the following:
ʼʼʼ
POST /app/getUserNotes HTTP/1.1
Host: mtnmobad.mtnbusiness.com.ng
User-Agent: Mozilla/5.0 (X11; Linux x86_64; rv:97.0) Gecko/20100101 Firefox/97.0
Accept: application/json, text/plain, */*
Accept-Language: en-US,en;q=0.5
Accept-Encoding: gzip, deflate
Content-Type: application/json
Content-Length: 195
Origin: https://mtnmobad.mtnbusiness.com.ng
Connection: close
Referer: https://mtnmobad.mtnbusiness.com.ng/
Cookie: G_ENABLED_IDPS=google; connect.sid=s%3ATYGgZ8wqgEinB9zX0d7-OdZyt2jXa_ev.hQw0FOvTD5bB159jCtqA%2BXv7z%2FHROL%2B2vSS6mNK%2FqVg
Sec-Fetch-Dest: empty
Sec-Fetch-Mode: cors
Sec-Fetch-Site: same-origin

{"params":{"updates":[{"param":"user","value":{"userEmail":"<PUT_VICTIM_EMAIL_HERE>"},"op":"a"}],"cloneFrom":{"updates":null,"cloneFrom":null,"encoder":{},"map":null},"encoder":{},"map":null}}
ʼʼʼ

Simply replace the place holder `<PUT_VICTIM_EMAIL_HERE>` with the victim's email and you can see private data about his account such as phone number and account information, as you can see that's PII information being leaked.

## Impact

PII leakage.
```

</details>

---

### [Insecure Direct Object Reference (IDOR) Allows Viewing Private Report Details via /bugs.json Endpoint](https://hackerone.com/reports/2487889)

<span class="sev sev-critical">critical</span> **HackerOne** by bate5a · HackerOne · disclosed 2024-05-23

The Insecure Direct Object Reference (IDOR) vulnerability allowed viewing private report details through the /bugs.json endpoint. Any private reports could be accessed by sending a POST request to the endpoint with the organization ID and a single-digit text query. This gave access to sensitive information such as report titles, URLs, IDs, states, substates, severity ratings, submission details, and reporter names.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
### Hi H1 i hope you are Doing Well Today :)



### Explaining

* I Found that any private reports can be accessed by sending a POST request to the `/bugs.json` endpoint. This vulnerable endpoint requires `organization_id`, which takes the organization's ID as a value. It also requires `text_query`, which is used to search for report IDs. within this  org  , Now you can append the example organization ID mentioned on the policy page, `58579`. and For the `text_query`, you can simply append a single digit, such as 1, or any other single number. This will query all reports containing this digit, provided they belong to the specified organization



### Step To Reproduce 

1.Send a POST request to this endpoint. You can change the organization_id to anything, but leave it as it is 

ʼʼʼ

POST /bugs.json HTTP/2
Host: hackerone.com
Cookie:  __Host-session=Your-Session-Here
X-Csrf-Token: Your-Csrf-Here
Content-Type: application/x-www-form-urlencoded; charset=UTF-8
X-Requested-With: XMLHttpRequest
Te: trailers
Content-Length: 390

text_query=1&organization_id=58579&persist=true&sort_type=pg_search_rank&view=message&substates%5B%5D=new&substates%5B%5D=needs-more-info&substates%5B%5D=triaged&substates%5B%5D=resolved&substates%5B%5D=informative&substates%5B%5D=not-applicable&substates%5B%5D=duplicate&substates%5B%5D=retesting&substates%5B%5D=pending-program-review&substates%5B%5D=spam&duplicates_must_have_no_ref=true

ʼʼʼ




### Poc Video

█████████

## Impact

idor lead to view private reports `title`,`url`,`id`,`state`,`substate`,`severity_rating`,`readable_substate`,`created_at`,`submitted_at`,`reporter_name`
```

</details>

---

### [Insecure Direct Object Reference Protection bypass by changing HTTP method in IBM Your Learning endpoint.](https://hackerone.com/reports/2456603)

<span class="sev sev-critical">critical</span> **IBM** by suryahss · HackerOne · disclosed 2024-05-01

The Insecure Direct Object Reference vulnerability in the IBM Your Learning endpoint was reported, analyzed, and remediated. The vulnerability allowed bypassing the protection by changing the HTTP method.

---

### [Attachment disclosure via summary report](https://hackerone.com/reports/2442008)

<span class="sev sev-critical">critical</span> **HackerOne** by xklepxn · HackerOne · disclosed 2024-04-29

A critical vulnerability was discovered in the HackerOne platform that allowed an attacker to gain unauthorized access to attachments belonging to other users through the report summary editing functionality. By manipulating attachment IDs in the request, an attacker could view sensitive files that should have been restricted. The core issue was an Insecure Direct Object Reference (IDOR) vulnerability where attachment access was not properly validated across user accounts when editing summary reports. This posed a serious risk to the confidentiality of user data.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
**Summary:**

Hackerone provides a form for reporting vulnerabilities to various programs. where the form supports uploading files & previews (images or videos) but is not allowed to use file ids belonging to other accounts. but with the sumary report feature I as a hacker can reveal files belonging to other users just changing the id. this is very severe.


**Description:**

I have tried to call files belonging to other accounts through the submit report, edit report form but it doesn't work it always gets the response ʼʼʼ"was_successful":false,ʼʼʼ. but fortunately I can find another endpoint that is able to read files belonging to other accounts, namely in the sumary report feature.

### Steps To Reproduce
If you look at the video I attached, there I made the scenario "failed to read other account files" & "successfully read other account files" as for the steps as follows:
note : left victim right attacker

1. the attacker creates a report either draft or existing, then creates a Hacker summary 
2. then edit the summary and give the file to. 
3. intercept with intercept change the attacker file id to the victim file id
4. boom file read in markdown preview.

{F3155289}

### POC 
I don't know, uploading large files takes too long in attacth, I just put the poc via yt. : https://████ (private video)
or in gdrive, if yt can't be seen yet  : https://███████

### Optional: Supporting Material/References (Screenshots)

####raw text in video :
ʼʼʼ
attachment leaked via add sumary report :

victim file id : 
3155239

I WILL CHANGE F3155244 TO 3155239
ATTACKER file : 

3155241
3155242
"was_successful":true, (IF FILE FROM ATTACKER) I WILL CHANGE TO VICTIM FILE
"was_successful":false, WILL FALSE 

trying leak via content : false positive
leak via sumary : successful
ʼʼʼ
#### endpoint affected  (attachment_ids)

ʼʼʼ
PUT /reports/████/summaries/███████ HTTP/2
Host: hackerone.com
.....all header ...
Content-Length: 908
Origin: https://hackerone.com
Sec-Fetch-Dest: empty
Sec-Fetch-Mode: cors
Sec-Fetch-Site: same-origin
Te: trailers

{"id":████████,"category":"researcher","content":"TESTEDIT\n\n{F3155244} ","updated_at":"2024-03-30T17:16:29.625Z","user":{"id":█████,"username":"█████","name":"██████████████","bio":"please see pdfx","cleared":false,"verified":false,"website":null,"location":"","created_at":"2024-03-29T11:27:50.077Z","url":"https://hackerone.com/██████████","hackerone_triager":false,"hackerone_employee":false,"user_type":"hacker","profile_picture_urls":{"small":"/assets/avatars/default-█████.png","medium":"/assets/avatars/default-███████.png","xtralarge":"/assets/avatars/default-███████.png"}},"can_view?":true,"can_create?":true,"attachments":[],"action_type":"publish","attachment_ids":[
3155239]}
ʼʼʼ

## Impact

This is very bad especially the id form is only numeric in order. I can just add all the file ids of the hackerone account. I can see other people's pocs if it's a video.
```

</details>

---

### [IDOR vulnerability reveals additional information](https://hackerone.com/reports/1770858)

<span class="sev sev-critical">critical</span> **Semrush** by a_d_a_m · HackerOne · disclosed 2024-03-07

An issue was identified in the Content Outline Builder product. Changing a user ID in a GraphQL request could reveal additional information about users. A subsequent internal review revealed no evidence of exploitation by unauthorized parties.

---

### [IDOR to account takeover on POST to █████████ by changing member_id parameter](https://hackerone.com/reports/2132183)

<span class="sev sev-critical">critical</span> **Mars** by xandsz · HackerOne · disclosed 2024-01-30

Website endpoint was vulnerable to account takeover by changing member ID parameter.

---

### [Insecure Direct Object Reference (IDOR) in GraphQL deleteProfileImages Mutation](https://hackerone.com/reports/2968039)

<span class="sev sev-high">high</span> **Autodesk** by alphahacks · HackerOne · disclosed 2025-02-21

The Insecure Direct Object Reference (IDOR) vulnerability was discovered in the GraphQL deleteProfileImages mutation of the Autodesk User Profile. The vulnerability could have allowed an attacker to delete another user's photo through the "id" parameter. Autodesk has addressed the vulnerability.

---
