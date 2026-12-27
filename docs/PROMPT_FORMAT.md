# Prompt format reference

## Required fields

- `title`: human-readable prompt title.
- `description`: one sentence describing the outcome.
- `category`: folder name under `prompts/`.
- `type`: one of `general`, `coding-agent`, `research`, `writing`, `product-planning`, or `qa`.

## Optional fields

- `subcategory`: nested folder name.
- `difficulty`: `beginner`, `intermediate`, or `advanced`.
- `tools`: list of compatible tools or agent types actually tested.
- `tags`: lowercase search terms.
- `featured`: boolean; use sparingly.
- `status`: `draft`, `starter`, or `tested`.
- `updated`: ISO date, only when the date is known.

## Allowed categories

Categories are discovered from directories: `development`, `design`, `product`, `project-management`, `testing`, `content`, and `general`. Additional category folders are allowed, but add a name and description in `src/lib/config.ts`.

## Body sections

Use ordinary Markdown after the frontmatter. Recommended sections are `When to use`, `What you need to provide`, `Prompt`, `Usage notes`, and `Expected outcome`. Only `Prompt` is required for the copy button to have clean content.

## Valid example

```yaml
---
title: Review a Pull Request
description: Find correctness and security issues before merge.
category: development
subcategory: code-review
type: coding-agent
tools:
  - repository-aware-coding-agents
tags:
  - code-review
  - security
featured: false
status: draft
---
```

## Invalid examples

- Missing `title`, `description`, `category`, or `type`.
- Using a category that does not match the folder.
- Using an unsupported `type` value.
- Inventing dates, compatibility, or difficulty.
