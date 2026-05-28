---
title: "Broken Access Control"
description: "9 disclosed Broken Access Control reports."
sidebar:
  order: 8
  badge:
    text: "9"
---

**9** disclosed reports classified as **Broken Access Control**.

Severity breakdown: <span class="sev sev-critical">critical</span> 9

### [Unauthorized coins transfer from locking account(s)](https://hackerone.com/reports/2976481)

<span class="sev sev-critical">critical</span> **Cosmos** by unknown_feature · HackerOne · disclosed 2025-06-29

The Cosmos SDK was found to have a vulnerability that allowed unauthorized transfer of funds from locking accounts. The issue was specifically identified in the `periodic-locking-account`, but it was believed to affect other locking account types as well. The vulnerability stemmed from the way the `SendCoins` function validated the sender's identity, which could be bypassed when the message was packed into a `MsgExecute` transaction. This allowed an attacker to transfer funds from a locking account they did not own, if the account had unlocked funds after the locking period had ended.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
### Summary of Impact
An attacker can transfer money from the locking account they don't own(if the account has unlocked funds, can be after locking period is over). The POC is done for `periodic-locking-account`. But it seems like more locking accounts are affected because the issue seems to be in [SendCoins](https://github.com/cosmos/cosmos-sdk/blob/7e391959b9aebf055294b24b7f392346709dae64/x/accounts/defaults/lockup/lockup.go#L285-L284).  And it's used by all of them. When it calls the function it passes sender from the message `msg.Sender` in [checkSender](https://github.com/cosmos/cosmos-sdk/blob/7e391959b9aebf055294b24b7f392346709dae64/x/accounts/defaults/lockup/lockup.go#L333) it checks that the sender == owner. But the issue here is that msg.Sender is not validated anywhere bc this message is packed into [MsgExecute](https://github.com/cosmos/cosmos-sdk/blob/7e391959b9aebf055294b24b7f392346709dae64/api/cosmos/accounts/v1/tx.pulsar.go#L4444-L4443).  While executing it sets original sender into the [context ](https://github.com/cosmos/cosmos-sdk/blob/7e391959b9aebf055294b24b7f392346709dae64/x/accounts/keeper.go#L284). And in case of multisig account it correctly takes it from [ctx](https://github.com/cosmos/cosmos-sdk/blob/7e391959b9aebf055294b24b7f392346709dae64/x/accounts/defaults/multisig/account.go#L168) . At least in those places I looked at. But these locking accounts take it from the message. And it can be anything. 

#### POC scenario

1. We first create a periodic-locking-account at  the [victim ](https://gist.github.com/unknownfeature/d0b8cfcf263904d9be4707dded38c706#file-main-rs-L28). Locking period is small so we wouldn't wait long.
2. Then we wait for locking period to end and transfer money to the [attacker](https://gist.github.com/unknownfeature/d0b8cfcf263904d9be4707dded38c706#file-main-rs-L55)

### Steps to Reproduce
Go and Rust required

1. Checkout latest version of [cosmos-sdk](https://github.com/cosmos/cosmos-sdk) and run `make build`. Note the path to binariy and when it's done replace the path [in setup_chain](https://gist.github.com/unknownfeature/d0b8cfcf263904d9be4707dded38c706#file-setup_chain-L18).

 2. Create rust project with attached `Cargo.toml`.  Download all attached *.rs files and put them into `src` folder.

 3. Make sure setup_chain has execute permission. Run `./setup_chain`.  Wait for it to start. And then run the rust project. See the POC video.
{F4027705}

### Workarounds
Doesn't seem like there are any

### Supporting Material/References
1. setup_chain - script that sets up and starts the chain
2. main.rs, types.rs, client.rs, func.rs, msg.rs and Cargo.toml the attack itself. Sorry there are a lot of files. I'll probably push it all somewhere and update the report. 
3. attack.mov - the video of POC

## Impact

An attacker can take over someone's funds that were locked and then unlocked on the locking account. The POC particularly demonstrates `periodic-locking-account`.  But there are reasons to believe more locking accounts are affected.
```

</details>

---

### [unauthorized access and add user and change personal information all users](https://hackerone.com/reports/2828641)

<span class="sev sev-critical">critical</span> **Mars** by bughunter0x7 · HackerOne · disclosed 2025-05-27

The report describes a vulnerability in the ██████████ website, where unauthorized access to an API endpoint allowed attackers to add new users and modify personal information of existing users. The vulnerability was classified as Improper Access Control. The issue stemmed from the absence of proper authentication and authorization mechanisms on the ██████████ endpoint, which handled user registration and profile updates. This vulnerability allowed anyone to create new user accounts or modify existing user information without requiring any authentication. Additionally, the vulnerability was compounded by a predictable user identifier system (4-digit codes) that could be easily enumerated through brute force methods to identify valid user profiles through the ██████████ endpoint.

---

### [change part of personal information all users](https://hackerone.com/reports/2828693)

<span class="sev sev-critical">critical</span> **Mars** by bughunter0x7 · HackerOne · disclosed 2025-05-12

The report describes a vulnerability in the ██████████ website, where unauthorized access to an API endpoint allowed attackers to add new users and modify personal information of existing users. The vulnerability was classified as Improper Access Control. The issue stemmed from the absence of proper authentication and authorization mechanisms on the ██████████ endpoint, which handled user registration and profile updates. This vulnerability allowed anyone to create new user accounts or modify existing user information without requiring any authentication. Additionally, the vulnerability was compounded by a predictable user identifier system (4-digit codes) that could be easily enumerated through brute force methods to identify valid user profiles through the ██████████ endpoint.

---

### [Admin Dashboard Access Leads to Updating Merchant Info](https://hackerone.com/reports/2801787)

<span class="sev sev-critical">critical</span> **MTN Group** by tinopreter · HackerOne · disclosed 2025-03-02

The application had a hidden registration endpoint that allowed an unauthorized user to sign up for an admin portal. This granted the user access to the admin dashboard, where they could view, edit, and delete information for registered merchants, cashiers, stations, and supervisors.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
## Summary:
The ███████ application provides access to 3(Merchant, Supervisor, Admin) classes of users. Looking at the Admin side, its clear only permitted admins can login to the portal since nothing on the UI indicates a register feature. However I was able to find a registration endpoint to sign up. Now I have access to the Admin dashboard. Based on the functionalities there, it's evident an outsider shouldn't have access to this.

## Steps To Reproduce:
[add details for how we can reproduce the issue]

  1. Visit ████████ and signup
  2. Login at ██████ and you will be redirected to the admin dashboard where you can approve or decline transactions.
{F3704827}   
  3. At ███████, you can see a list of registered Merchant accounts in the application.    
{F3704841}  

  You can edit their data, 
`Change their account credentials`
`change their account number to an attacker's: thereby 
  receiving payments made to them`,  
`disable` or `delete` their account, etc.  
{F3704837}    
{F3704907}

##!EDIT

Initially my report focused on the merchants, however it affects, Cashiers, Stations and Supervisors also. You can edit and delete their data also by navigating the the URLs below:  

███████
█████████
█████████   

#IMPORTANT
You can see the passcode for various supervisor accounts at
███   
{F3704923}

## Impact

Direct access to admin functionalities, where an attacker can modify merchant financial account information, disable and delete account of MTN clients. An outsider like myself shouldn't have access to this.
```

</details>

---

### [Account Takeover via Password Reset without user interactions](https://hackerone.com/reports/2293343)

<span class="sev sev-critical">critical</span> **GitLab** by asterion04 · $35,000 · HackerOne · disclosed 2025-02-26

The report submitted to GitLab described a vulnerability that allowed account takeover via the password reset form. The vulnerability was triggered by modifying the JSON request to include the victim's email along with the attacker's email. This resulted in the password reset email being sent to both emails, allowing the attacker to access the victim's account by using the reset link.

---

### [OTP code Leaked in API Response](https://hackerone.com/reports/2633888)

<span class="sev sev-critical">critical</span> **MTN Group** by tinopreter · HackerOne · disclosed 2025-01-08

The application allowed users to sign up for device insurance. When getting a quote, an OTP code was sent to the user's phone number for authentication, but the same OTP code was also returned in the API response.

<details>
<summary>Full writeup (from GitHub mirror)</summary>

```text
## Summary:
The application https://corporate.admyntec.co.za allows users to sign up for device insurance. When you Get a Quote, it requires authentication via phone number. An OTP is sent to the phone number to further validate the action was initiated by the legit user. Except this same OTP code is returned in the OTP response.

## Steps To Reproduce:

  1.Vist https://corporate.admyntec.co.za/customerInsurance and get a quote. 
  2. Have a proxy interceptor tool like burpsuite running. Now enter any valid MTN number.
   3. Notice the OTP code is also returned in the API's response

{F3484295}

## Impact

It's possible to sign up with other users accounts. It's possible to log into other users accounts as well.
```

</details>

---

### [SAML Signature verification bypass allows logging into any user (with specific conditions)](https://hackerone.com/reports/2579939)

<span class="sev sev-critical">critical</span> **GitHub** by ahacker1 · HackerOne · disclosed 2024-10-10 · CVE-2024-6800

The vulnerability allowed an attacker with direct network access to GitHub Enterprise Server to forge a SAML response and gain unauthorized access to the instance, including site administrator privileges, by exploiting a signature verification bypass. The vulnerability affected all versions of GitHub Enterprise Server prior to 3.14 and was addressed in versions 3.13.3, 3.12.8, 3.11.14, and 3.10.16.

---

### [Lack of Tenant Scoping Enables Limited Cross-Tenant Data Querying and Mutation](https://hackerone.com/reports/2327238)

<span class="sev sev-critical">critical</span> **Enjin** by tushar_rec0n · HackerOne · disclosed 2024-01-25

A vulnerability was demonstrated on the Enjin Platform that allowed for limited cross-tenant data querying and mutation, enabling querying or mutating of someone else's data in certain cases. A full assessment found this had not been exploited outside of the report.

---

### [Unauthenticated Remote Access to Testing Endpoint](https://hackerone.com/reports/2192984)

<span class="sev sev-critical">critical</span> **IBM** by sajidraza · HackerOne · disclosed 2023-12-04

Unauthenticated remote access to a testing endpoint was reported, analyzed and remediated.

---
