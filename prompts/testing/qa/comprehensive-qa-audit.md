---
title: Comprehensive Website QA Audit
description: Evaluate a website systematically and produce actionable, reproducible QA findings.
category: testing
subcategory: qa
type: qa
tools:
  - browser-enabled-agents
  - repository-aware-agents
tags:
  - qa
  - testing
  - usability
  - accessibility
  - regression
featured: true
status: starter
---

# Comprehensive Website QA Audit

> Evaluate a website systematically and produce actionable, reproducible QA findings.

## Metadata

- **Category:** Testing & QA
- **Type:** Coding Agent / QA
- **Works with:** Browser-enabled agents and repository-aware agents
- **Tags:** qa, testing, usability, accessibility, regression
- **Status:** Starter prompt

## When to use

Use before a release, after a major feature, or when assessing an existing website.

## What you need to provide

- Website URL or local environment.
- Test account and access instructions, if required.
- Supported browsers and devices, if known.
- Areas that are in scope or out of scope.

## Prompt

```text
Act as a senior QA engineer testing a real website.

TARGET
[WEBSITE_URL_OR_LOCAL_ENVIRONMENT]

TEST CONTEXT
- User roles or test accounts: [DETAILS]
- Target browsers/devices: [DETAILS]
- Scope: [PAGES / FEATURES / FULL SITE]
- Known limitations: [DETAILS]

OBJECTIVE
Find reproducible issues that affect functionality, usability, accessibility, compatibility, or reliability.

TEST METHOD
1. Map the key pages and user journeys in scope.
2. Test navigation, forms, validation, buttons, links, filters, search, and important workflows.
3. Check loading, empty, success, failure, and permission states where applicable.
4. Check responsive behavior at representative viewport sizes.
5. Review keyboard navigation, labels, focus visibility, and basic accessibility.
6. Check for console errors and failed network requests if tools allow.
7. Test realistic edge cases without damaging production data.
8. Avoid destructive actions unless explicitly authorized.

BUG REPORT FORMAT
For each issue provide:
- Unique ID
- Short title
- Severity: Critical / High / Medium / Low
- Environment and viewport
- Preconditions
- Steps to reproduce
- Expected result
- Actual result
- Evidence or screenshot reference, if available
- Suggested next step

IMPORTANT
- Report only issues you actually observed.
- Clearly label untested areas.
- Do not invent screenshots, logs, or reproduction steps.
- Do not expose real user data.
- Do not make production changes or submit real transactions.
- Separate usability suggestions from confirmed defects.

FINAL REPORT
Summarize test coverage, findings by severity, blocked areas, notable risks, and recommended retest priorities.
```

## Usage notes

Use a staging environment and test accounts whenever possible. A browser-enabled agent may be needed for live interaction.

## Expected outcome

A prioritized QA report with reproducible steps and clear separation between defects and improvement suggestions.
