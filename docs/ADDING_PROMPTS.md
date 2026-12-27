# How to add a prompt

This guide assumes no Astro experience. You only need a Markdown file and a pull request.

## 1. Choose a category

Pick the folder under `prompts/` that best matches the task: development, design, product, project-management, testing, content, or general.

## 2. Choose or create a subcategory

Subcategories are nested folders. Use lowercase hyphenated names such as `code-review` or `feature-planning`. Create a new subcategory only when several prompts will share it.

## 3. Name the file

Use lowercase hyphens, for example `review-accessibility.md`. The filename becomes part of the prompt URL.

## 4. Start from a template

Copy one of these files:

- `templates/prompt-template.md` for general prompts
- `templates/coding-agent-template.md` for coding agents
- `templates/research-prompt-template.md` for research prompts

## 5. Write the frontmatter

```yaml
---
title: My Prompt
description: What it helps someone do.
category: development
subcategory: code-review
type: coding-agent
tools:
  - repository-aware-coding-agents
tags:
  - code-review
featured: false
status: draft
---
```

## 6. Write the prompt

Keep the reusable prompt inside a `## Prompt` fenced code block. Add `## When to use`, `## What you need to provide`, `## Usage notes`, and `## Expected outcome` only when they are useful.

## 7. Preview locally

```bash
npm install
npm run dev
```

Open the printed local URL and check the prompt page, category page, search, and filters.

## 8. Submit

Commit the Markdown file and open a pull request. Explain what the prompt does and when it is useful.

## Complete example

See `prompts/development/code-review/senior-code-reviewer.md` for a complete migrated prompt.
