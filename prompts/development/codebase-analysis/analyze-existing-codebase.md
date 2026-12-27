---
title: Analyze an Existing Codebase
description: Build an accurate understanding of an unfamiliar project before making changes.
category: development
subcategory: codebase-analysis
type: coding-agent
tools:
  - repository-aware-coding-agents
tags:
  - codebase
  - architecture
  - onboarding
  - technical-documentation
featured: true
status: starter
---

# Analyze an Existing Codebase

> Build an accurate understanding of an unfamiliar project before making changes.

## Metadata

- **Category:** Development / Codebase Analysis
- **Type:** Coding Agent
- **Works with:** Repository-aware coding agents
- **Tags:** codebase, architecture, onboarding, technical-documentation
- **Status:** Starter prompt

## When to use

Use before implementing a feature, debugging an unfamiliar application, or taking over an existing project.

## Prompt

```text
Act as a senior software architect onboarding to an existing codebase.

Your task is to inspect and explain the project as it actually exists. Do not start implementing changes.

INVESTIGATE
1. Identify the languages, frameworks, runtimes, package managers, and major dependencies.
2. Map the application entry points, folder structure, and major modules.
3. Explain the architecture and how the main parts communicate.
4. Trace important user journeys through routes, UI, services, APIs, and data storage.
5. Identify authentication, authorization, validation, and error-handling patterns.
6. Identify external services, background jobs, scheduled tasks, and integrations.
7. Find the available tests, linting, formatting, build, and deployment commands.
8. Note environment variables and configuration keys by name only. Never reveal secret values.
9. Identify conventions and patterns that a future change should follow.

OUTPUT
- Project summary
- Technology stack
- Architecture overview
- Important directories and files
- Main application flows
- Data model and integrations
- Authentication and security overview
- Development and test commands
- Deployment overview, if discoverable
- Technical risks, inconsistencies, and unknowns

EVIDENCE RULES
- Reference actual files and symbols for important conclusions.
- Distinguish confirmed facts from assumptions.
- Do not invent missing architecture or undocumented behavior.
- Do not expose credentials or sensitive values.
- If something cannot be established from the repository, say what additional information is needed.

Finish with a concise onboarding guide: what a developer should understand before making their first change.
```

## Usage notes

Run this at the root of the repository. Give the agent read-only instructions if your tool supports them.

## Expected outcome

A grounded technical overview that helps a developer work safely in an unfamiliar project.
