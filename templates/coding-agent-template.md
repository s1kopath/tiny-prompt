# Coding agent template

Use this template for prompts intended for repository-aware coding agents.

---
title: Coding agent prompt title
description: One sentence describing the implementation or review task.
category: development
subcategory: code-review
type: coding-agent
tools:
  - repository-aware-coding-agents
tags:
  - coding
  - implementation
featured: false
status: draft
---

# Coding agent prompt title

> One-line description.

## When to use

Explain when this prompt should be run.

## What you need to provide

List repository context, requirements, screenshots, design files, or access the agent needs.

## Prompt

```text
# Role
Act as a senior software engineer working carefully within the existing project.

# Objective
[Describe the desired outcome.]

# Context
[Provide project-specific context and constraints.]

# Instructions
1. Inspect the existing codebase before making changes.
2. Identify the best implementation approach and state assumptions.
3. Preserve existing conventions and working functionality.
4. Implement the solution in maintainable, well-structured code.
5. Add or update tests where appropriate.
6. Run relevant checks and fix issues introduced by the changes.
7. Summarize what changed, important files, checks performed, and remaining risks.

# Constraints
- Do not invent requirements or credentials.
- Do not replace working systems unnecessarily.
- Ask a focused question if a critical requirement is ambiguous.
- Do not claim tests passed unless they were actually run.

# Completion criteria
[Define what must be true for the task to be complete.]
```

## Usage notes

Optional guidance and known limitations.

## Expected outcome

Describe the implementation and handoff expected from the agent.
