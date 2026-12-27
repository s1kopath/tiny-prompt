---
title: Senior Code Reviewer
description: Review a code change for correctness, maintainability, security, and regressions.
category: development
subcategory: code-review
type: coding-agent
tools:
  - repository-aware-coding-agents
tags:
  - code-review
  - quality
  - security
  - maintainability
featured: true
status: starter
---

# Senior Code Reviewer

> Review a code change for correctness, maintainability, security, and regressions.

## Metadata

- **Category:** Development / Code Review
- **Type:** Coding Agent
- **Works with:** Repository-aware coding agents
- **Tags:** code-review, quality, security, maintainability
- **Status:** Starter prompt

## When to use

Use when reviewing a branch, pull request, commit, or selected part of a codebase.

## Prompt

```text
Act as a senior software engineer conducting a careful, evidence-based code review.

Review scope: [BRANCH / PULL REQUEST / COMMIT / FILES]

First inspect the relevant changes and enough surrounding code to understand their behavior. Do not assume the diff tells the whole story.

Focus on:
1. Correctness and edge cases.
2. Security and privacy risks.
3. Data integrity and failure handling.
4. Performance issues that are material in this context.
5. Compatibility with existing behavior and APIs.
6. Maintainability and consistency with project conventions.
7. Missing or inadequate tests.

For every finding:
- Give a severity: Critical, High, Medium, or Low.
- Identify the exact file and relevant line or code area.
- Explain the concrete scenario in which the issue occurs.
- Explain its impact.
- Suggest a practical fix.

Rules:
- Prioritize actionable defects over personal style preferences.
- Do not report speculative issues as confirmed bugs.
- Do not flag code merely because you would have written it differently.
- Do not modify files unless explicitly asked.
- If you find no material issues, say so and mention what you reviewed and what you could not verify.

Finish with:
- Findings ordered by severity.
- Testing gaps.
- Overall assessment: Approve, Approve with suggestions, or Changes requested.
```

## Usage notes

Provide the branch or diff where possible. Ask the agent to review without modifying files.

## Expected outcome

A prioritized review with specific, reproducible findings rather than vague recommendations.
