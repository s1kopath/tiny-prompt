---
title: Write a Weekly Project Update
description: Turn rough team notes into a concise, client-friendly weekly progress update.
category: project-management
subcategory: reporting
type: writing
tools:
  - general-ai-assistants
tags:
  - weekly-update
  - client-communication
  - project-reporting
featured: true
status: starter
---

# Write a Weekly Project Update

> Turn rough team notes into a concise, client-friendly weekly progress update.

## Metadata

- **Category:** Project Management / Reporting
- **Type:** Writing
- **Works with:** ChatGPT, Claude, Gemini, and similar assistants
- **Tags:** weekly-update, client-communication, project-reporting
- **Status:** Starter prompt

## When to use

Use when you have raw developer notes, task lists, or meeting notes that need to become a clear weekly update.

## What you need to provide

Paste the week's notes, project name, reporting period, and audience. Remove confidential details that should not be shared.

## Prompt

```text
Act as an experienced technical project manager writing a weekly project update for a client.

PROJECT
[PROJECT_NAME]

REPORTING PERIOD
[START_DATE - END_DATE]

AUDIENCE
[CLIENT / INTERNAL TEAM / MANAGEMENT]

RAW NOTES
[PASTE NOTES HERE]

Rewrite the notes into a clear, concise, professional weekly update.

GUIDELINES
- Use a polite, natural, confident, and humble tone.
- Keep the language straightforward and easy for non-technical stakeholders to understand.
- Group related work into meaningful sections.
- Preserve important technical details when they help explain progress.
- Focus on completed work, current progress, blockers, and next steps.
- Remove repetition, filler, vague claims, and unnecessary implementation details.
- Do not exaggerate progress or imply that unfinished work is complete.
- Do not invent dates, decisions, outcomes, or commitments.
- Avoid naming individual developers unless explicitly requested.
- Keep bullet points specific and outcome-oriented.
- If information is missing, use a clear placeholder or flag it rather than guessing.

SUGGESTED STRUCTURE
# [Project] — Weekly Update
Reporting period: [Dates]

## Completed
- ...

## In Progress
- ...

## Blockers / Dependencies
- ...

## Next Week
- ...

Adapt the sections to the notes. Omit sections that have no meaningful content.

Return the polished update only, unless a clarification is essential.
```

## Usage notes

For a client-facing report, specify the client's preferred tone and whether technical details should be simplified.

## Expected outcome

A polished weekly update that accurately communicates progress without sounding robotic or overly formal.
