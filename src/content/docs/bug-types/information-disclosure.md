---
title: "Information Disclosure"
description: "10 disclosed Information Disclosure reports."
sidebar:
  order: 5
  badge:
    text: "10"
---

**10** disclosed reports classified as **Information Disclosure**.

Severity breakdown: <span class="sev sev-critical">critical</span> 10

### [Critical Information Disclosure via /talos/api/v1/files/upload](https://hackerone.com/reports/3228011)

<span class="sev sev-critical">critical</span> **Bykea** by sameer_ali · HackerOne · disclosed 2025-09-17

A vulnerability was discovered in the file upload functionality, where uploaded files were first stored on the server before being sent to S3. Due to a configuration flaw, memory chunks from the server were included in some uploaded files. This issue was classified as critical and was addressed as a priority.

---

### [Netlify Authentication Token Exposed in Public Mozilla CI Logs](https://hackerone.com/reports/2915647)

<span class="sev sev-critical">critical</span> **Mozilla** by samirsec0x01 · $1,500 · HackerOne · disclosed 2025-05-13

A critical vulnerability was discovered involving the exposure of a Netlify authentication token within publicly accessible logs. The token provided full access to the "Mozilla IT Web SRE" Netlify account, bypassing all restrictions. The token's permissions encompassed roles such as Owner, Developer, Billing Admin, Reviewer, Publisher, and Content Editor, granting complete control over site management, deployments, billing, and content configurations.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
A critical vulnerability was discovered involving the exposure of a Netlify authentication token within publicly accessible logs. This token provided full access to the `Mozilla IT Web SRE` Netlify account, bypassing all restrictions. The token’s permissions encompassed roles such as Owner, Developer, Billing Admin, Reviewer, Publisher, and Content Editor, granting complete control over site management, deployments, billing, and content configurations. This exposed API key posed significant security risks, enabling unauthorized users to manipulate the account and its associated assets freely.

---

### **Key Information:**
- **Exposed Token:** `███`
- **Source of Exposure:**
  - **Public URL:** [Mozilla CI Logs](https://firefox-ci-tc.services.mozilla.com/tasks/d5NRF8FdQamV9XdPO_mTBQ/runs/0/logs/public/logs/live.log)
  - **File:** `live.log`
- **API Used for Verification:** [Netlify API Documentation](https://open-api.netlify.com/)
- **Website at Risk:** `https://crash-pings.mozilla.org`
- **Account at Risk:** `Mozilla IT Web SRE`

---

### **Steps to Reproduce:**

1. **Access Public Log:**
   - Open the following URL in a browser: [Mozilla CI Logs](https://firefox-ci-tc.services.mozilla.com/tasks/d5NRF8FdQamV9XdPO_mTBQ/runs/0/logs/public/logs/live.log).

2. **Locate the Exposed Token:**
   - Search for the keyword `auth:` in the log file.
   - Extract the Netlify token (e.g., `███`).

3. **Verify Token Validity:**
   - Use the token to query the Netlify API. For example:

ʼʼʼbash
curl -X GET https://api.netlify.com/api/v1/accounts -H "Authorization: Bearer ████" -s | jq
ʼʼʼ

   - Observe the response containing sensitive information about the Netlify account's sites.

ʼʼʼjson
[
  {
    "name": "Mozilla IT Web SRE",
    "slug": "mozilla-it",
    "role": "Developer",
    ...
    ...
    "selected_access_site_ids": [
      "5a05c659-aa54-4184-bdbe-7faa4dd497b5"
    ],
    "billing_name": "it-sre",
    "billing_email": "it-sre@mozilla.com",
    "billing_details": null,
    ...
    ...
    "roles_allowed": [
      "Owner",
      "Developer",
      "Billing Admin",
      "Reviewer",
      "Publisher",
      "Content Editor"
    ],
    "created_at": "2019-06-26T13:57:19.242Z",
    "updated_at": "2024-07-08T18:56:21.541Z",
    "has_site_password": false,
    "site_sso_login": false,
    "site_sso_login_context": "all",
    "site_jwt_secret": null,
    "saml_config": {
      "idp_entity_id": "urn:auth.mozilla.auth0.com",
      "idp_sso_target_url": "https://auth.mozilla.auth0.com/samlp/hj3jYIhcrgvPWTpnFoHWLPx57t6KKqhA",
      "idp_slo_target_url": "https://auth.mozilla.auth0.com/samlp/hj3jYIhcrgvPWTpnFoHWLPx57t6KKqhA/logout",
      "idp_cert_fingerprint": "2F:C4:72:FC:FE:1C:69:A6:6E:8B:A7:FA:72:AA:3D:08:B0:A0:6A:F8"
    },
    "saml_session_expiration": 604800,
    "deploy_notifications_per_repo": true,
    "payments_gateway_name": "zuora_production",
    "lifecycle_state": "active",
    "lifecycle_state_reason": null,
    "weeks_past_due": null,
    "days_until_disabled": null,
    "current_billing_period_start": "2024-12-26T00:00:00.000-08:00",
    "next_billing_period_start": "2025-01-26T00:00:00.000-08:00",
    "current_usage_period_start": "2024-12-01T00:00:00.000-08:00",
    "next_usage_period_start": "2025-01-01T00:00:00.000-08:00",
    ...
    ...
    "type_name": "Enterprise",
    "type_id": "58f792a3d6865d698b6879bd",
    "type_slug": "enterprise",
    "monthly_seats_addon_dollar_price": "0.0",
    "owner_ids": [
      "60be48126deb9594c56ad4a0",
      "60c285a4fa8ef00f41b7a171",
      "60eda0538f4cf6540569b4b5",
      "62548540b51a811561330ed7",
      "62c5e063fe09d502f8dc2519",
      "62f22a000c27a1187e2be65b",
      "62ffe60780a012285fb7d36f",
      "63b429858592e6679549e622",
      "650deaef51dc692b41f8b3f2",
      "658210e2646ba26e2d050ff4"
    ],
    "saml_enabled": true,
    "org_saml_enabled": false,
    "org_mfa_enabled": false,
    "default": false,
    "cancellable": false,
    "has_builds": true,
    "enforce_saml": "enforced_strict",
    "team_logo_url": null,
    "can_start_pro_trial": false,
    "on_pro_trial": false,
    "can_start_enterprise_trial": false,
    "on_enterprise_trial": false,
    "security_contacts": [],
    "gitlab_self_hosted_config": null,
    "github_enterprise_config": null,
    "bitbucket_self_hosted_config": null
  }
]
ʼʼʼ

4. **Confirm Full Access:**
   - Perform other API requests, such as deploying, deleting, or modifying sites.
   - For example, access sensitive logs, environment variables, or site configurations.
   - You can test all endpoints in Netlify api docs: https://open-api.netlify.com

---

## **Proof of Concept (PoC):**
I have created a POC video:
███

---

### **Recommendations:**

1. **Revoke the Token:**
   - Revoke the exposed token immediately and notify all affected stakeholders.

2. **Audit Logging Practices:**
   - Review all CI/CD pipelines to ensure sensitive data (e.g., authentication tokens) are masked.

3. **Enhance Token Security:**
   - Implement OAuth scopes or IP whitelisting to restrict token usage.
   - Monitor for suspicious API usage to detect possible exploitation.

---

## **Thank You!**
I appreciate the opportunity to report this critical issue and assist in securing your systems.

---

## Impact

The leaked authentication token provides **full access** to the Netlify account, leading to the following risks:

	1.	**Financial Theft:**
	-	Change the `billing_email` to divert all payouts to an attacker-controlled account.
	2.	**Site Compromise:**
	-	Modify, delete, or deploy malicious content on the associated site (https://crash-pings.mozilla.org).
	3.	**Data Exposure:**
	-	Access environment variables, logs, and other sensitive configuration data.
	4.	**Reputation Damage:**
	-	Use the compromised account to host malicious content or phishing attacks.
	5.	**Permanent Loss of Control:**
	-	Delete all sites and configurations, causing irreversible damage.
```

</details>

---

### [Unauthorized Account Access via Leaked Credentials in URL Format (Account Takeover )](https://hackerone.com/reports/3080597)

<span class="sev sev-critical">critical</span> **Khan Academy** by firec4t · HackerOne · disclosed 2025-05-07

The vulnerability allowed attackers to access user accounts on khanAcademy.com using leaked credentials that were publicly available. The credentials were found in clear text format on a third-party website. By entering the email and password, the attacker could perform an account takeover without the user's knowledge or any secondary verification.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
I discovered a critical vulnerability that allows attackers to access user accounts on khanAcademy.com using credentials publicly available on VirusTotal., an attacker can directly authenticate into a user’s account without any secondary verification or alert to the user.
i have reported a similar issue , here's the report ( 2981324 ) 

this time the email and password of the victim is archived in clear text ( https://en.khanacademy.org/login,██████,,█████████,,,█████████,██████████,Personal )

by entering the mail ( ██████████ ) and password ( ███████ ) in the login , the attacker can easily perform account takeover

Please Enforce 2FA: Make two-factor authentication mandatory, especially for accounts with detected exposure.

## Impact

Full account takeover: Unauthorized access to user accounts with no user awareness.

Exposure of personal data: Private information such as learning progress, messages, and linked accounts may be compromised.

Potential financial or reputational damage: If linked to other services, this access may lead to wider exploitation.
```

</details>

---

### [The /reports/:id.json endpoint discloses potentially sensitive user attributes when reporter summary is present](https://hackerone.com/reports/3000510)

<span class="sev sev-critical">critical</span> **HackerOne** by avinash_ · $25,000 · HackerOne · disclosed 2025-04-01

The /reports/:id.json endpoint disclosed potentially sensitive user attributes, including the reporter's email, OTP backup codes, phone number, graphql_secret_token, and t-shirt size when a reporter summary was present.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
Hi

The.json endpoint of any disclosed report is leaking reporter's email, OTP backup codes, reporter's phone number, "graphql_secret_token", tshirt size all the reporter account's internal details etc. 

ʼʼʼ
 GET /reports/█████.json HTTP/2
Host: hackerone.com
ʼʼʼ`

* I was checking Hackerone's disclosed report ██████████ and suddenly during check found .json point is leaking too much data of reporter ʼʼʼ████ʼʼʼ . I immediately reported it to you.

█████



* PoC:- Leakage of data of reporter

█████
█████





## Impact

Reporter H1 account private data disclosed
```

</details>

---

### [two aws access key and secret key and database username and password exposed](https://hackerone.com/reports/2401648)

<span class="sev sev-critical">critical</span> **Mozilla** by ghaazy · HackerOne · disclosed 2024-10-18

A security vulnerability was identified in a Docker image hosted on Docker Hub. The image, associated with Mozilla's Common Voice project, was found to contain exposed AWS access keys, AWS secret keys, and database credentials. These sensitive credentials were discovered within the file /code/scripts/test/config.json of the Docker image. The images were deleted from Docker Hub, the credentials were rotated, and the AWS users associated with them were removed.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
## Summary:
hello mozilla security team i found two aws access key and secret key and database username and password exposed  in dockerhub image 

## Steps To Reproduce:
go to https://hub.docker.com/r/mozilla/commonvoice
and do pull for this image
you will find them in 
/code/scripts/test/config.json
███████
poc of  the asw keys 
████
and also 
████
reference 
{F3097699}
and the enum for it 
████████
## Supporting Material/References
  *https://hackerone.com/reports/1720278
  * https://hackerone.com/reports/1580567

## Impact

## Summary:
exposure of sensitive data lead to many serious attacks and access
```

</details>

---

### [Jira Credential Disclosure within Mozilla Slack](https://hackerone.com/reports/2467999)

<span class="sev sev-critical">critical</span> **Mozilla** by griffinf · $1,000 · HackerOne · disclosed 2024-04-23

The Jira admin API keys were disclosed within a Mozilla Slack channel by a staff member. The exposed credentials allowed for the verification of the user's elevated privileges, including being a Jira Administrator, Administrator, and Jira Service Desk user.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
## Summary:
I was able to find Jira Admin API Keys disclosed within Mozilla's #███ Slack channel which was posted by a staff member of Mozilla.

## Steps To Reproduce:
  1.Navigate to the following file -█████
  2.Observe the exposed credentials on line 310-312 of the Python Script.
  3. Verify Groups with the following CURL request - `curl -u "██████:ATATT3xFfGF0V99l_█████████551CCC5D" -H "Content-Type: application/json" https://mozilla-hub.atlassian.net/rest/api/3/user/groups?accountId=████████`
 
4. Observe the following output which shows that the user is a Jira Administrator, Administrator and  Jira Service Desk user etc.

[{"name":"jira-servicedesk-users","groupId":"███","self":"███████:"jira-administrators","groupId":"████████","self":██████:"jira-software-users","groupId":"███","self":██████████:"jira-servicemanagement-customers-mozilla-hub","groupId":"██████████","self":███:"site-admins","groupId":"████████","self":██████:"administrators","groupId":"██████████","self":██████:"Managers","groupId":"█████","self":██████"}]

## Impact

## Summary:

Admin API credentials provide elevated privileges that can grant access to all projects, user accounts, configurations, and other sensitive data stored in Jira.
```

</details>

---

### [Creation of bounties through Customer API leads to private email disclosure](https://hackerone.com/reports/2382120)

<span class="sev sev-critical">critical</span> **HackerOne** by 0v3rw4tch · HackerOne · disclosed 2024-03-26

The creation of bounties through the Customer API led to the disclosure of private email addresses. The vulnerability was demonstrated by using both the API and GraphQL requests to award a program bounty to a user, which then exposed the email address of that user in the response.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
**Summary:**
Hello team,
It is possible to reveal any user email using the `BountiesHistoryQuery` request.
To demonstrate this, I will make use of both the API and the graphql requests.

### Steps To Reproduce

1. Log in to your account and create a demo
2. Head over to https://hackerone.com/organizations/████/settings/api_tokens and create a token with the report manager role
3. Head over to any profile of a user in hackerone and copy their user id
4. Use this request below to award a program bounty to that user using the API. `recipient_id` is the id of any user and `{id}` is your sandbox program id.
ʼʼʼ
let inputBody = "{\n  \"data\": {\n    \"type\": \"bounty\",\n    \"attributes\": {\n      \"recipient_id\": \"██████████\",\n          \"amount\": 51,\n      \"reference\": \"newbounty\",\n      \"title\": \"BOUNTY FROM Sandbox\",\n      \"currency\": \"USD\",\n      \"severity_rating\": \"high\"\n    }\n  }\n}";
let user = 'identifier';
let password = 'token';
let headers = new Headers();
headers.set('Authorization', 'Basic ' + btoa(user + ":" + password));
  headers.set('Content-Type', 'application/json');  headers.set('Accept', 'application/json');

fetch('https://api.hackerone.com/v1/programs/{id}/bounties',
{
  method: 'POST',
  body: inputBody,
  headers: headers
})
.then(function(res) {
    return res.json();
}).then(function(body) {
    console.log(body);
});

ʼʼʼ
5. You will get a success message

██████
6. After awarding the bounty, make the following Graphql request. Where `handle` is the handle of your sandbox team
ʼʼʼ
{"operationName":"BountiesHistoryQuery","variables":{"handle":"████","pageSize":25,"product_area":"other","product_feature":"other"},"query":"query BountiesHistoryQuery($handle: String!, $pageSize: Int!, $cursor: String) {\n  team(handle: $handle) {\n    id\n    currency\n    offers_bounties\n    state\n    bounties(first: $pageSize, after: $cursor) {\n   pageInfo {\n        endCursor\n        hasNextPage\n        __typename\n      }\n         edges {\n          node {\n          id\n    awarded_user{username} invitations{email token}     awarded_amount\n          awarded_bonus_amount\n          created_at\n          report {\n            id\n            database_id: _id\n            reporter {\n     email          id\n              username\n              __typename\n            }\n            title\n            __typename\n          }\n          total_awarded_amount\n          __typename\n        }\n        __typename\n      }\n      __typename\n    }\n    __typename\n  }\n}\n"}
ʼʼʼ
7. Notice the email of the user is shown in the response

█████████

## Impact

Reveal any user email
```

</details>

---

### [Datadog api keys exposed can be used to do all the read and write access to the instance](https://hackerone.com/reports/2307933)

<span class="sev sev-critical">critical</span> **Mars** by harshdranjan · HackerOne · disclosed 2024-01-25

A vulnerability was identified where Datadog API keys were exposed in a JavaScript file, which could have enabled unauthorized access to Datadog services. The issue was responsibly disclosed along with a proof-of-concept demonstration.

---

### [Mozilla Employee's Token for sql.telemetry.mozilla.org Exposed in Git Commit](https://hackerone.com/reports/2193815)

<span class="sev sev-critical">critical</span> **Mozilla** by yakirka · HackerOne · disclosed 2023-12-18

A Mozilla employee's API token was exposed in a GitHub repository, granting access to confidential data. The token was rotated and removed from the service.

---

### [Mozilla FuzzManager API Token Exposed in Git Commit](https://hackerone.com/reports/2030076)

<span class="sev sev-critical">critical</span> **Mozilla** by yakirka · HackerOne · disclosed 2023-11-29

An API token for a Mozilla fuzzing service was exposed in a GitHub repository commit. The token provided read-write access to internal fuzzing data. The token was rotated and configured for write-only access.

---
