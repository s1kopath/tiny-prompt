---
title: Generate a SaaS Feature List
description: Turn a product idea into a structured, implementation-aware feature specification.
category: product
subcategory: feature-planning
type: product-planning
tools:
  - general-ai-assistants
tags:
  - saas
  - product-planning
  - feature-list
  - mvp
featured: true
status: starter
---

# Generate a SaaS Feature List

> Turn a product idea into a structured, implementation-aware feature specification.

## Metadata

- **Category:** Product / Feature Planning
- **Type:** General / Product Planning
- **Works with:** ChatGPT, Claude, Gemini, and similar assistants
- **Tags:** saas, product-planning, feature-list, mvp
- **Status:** Starter prompt

## When to use

Use when exploring a new SaaS idea or preparing a feature breakdown for a prototype, proposal, or development team.

## What you need to provide

- Product idea and target users.
- Business model or operating context, if known.
- Any project name already chosen.
- Constraints such as budget, timeline, platform, and preferred technology.

## Prompt

```text
Act as an experienced product manager, SaaS architect, and business analyst.

I want to plan a product based on the following idea:

[DESCRIBE_PRODUCT_IDEA]

PROJECT NAME
[PROJECT_NAME, OR SUGGEST A SUITABLE NAME IF NONE IS PROVIDED]

CONTEXT AND CONSTRAINTS
- Target users: [TARGET_USERS]
- Platform: [WEB / MOBILE / BOTH]
- Budget or timeline: [IF KNOWN]
- Preferred technology: [IF ANY]
- Other constraints: [IF ANY]

Your task is to turn this idea into a practical product feature specification.

1. UNDERSTAND THE PRODUCT
Explain the problem, target audience, core value proposition, and primary user journeys. Identify assumptions and ambiguities rather than presenting guesses as facts.

2. DEFINE THE PRODUCT STRUCTURE
Identify user roles, major modules, permissions, and important relationships between modules.

3. BUILD THE FEATURE LIST
Organize features into logical modules. For each feature include:
- Feature name
- Short explanation
- Primary user or role
- Key behavior and business rules
- Dependencies, if any
- Priority: Must-have, Should-have, or Later

4. DEFINE THE MVP
Separate essential launch functionality from enhancements. Avoid overloading the first release.

5. IDENTIFY IMPORTANT SYSTEM REQUIREMENTS
Cover security, privacy, performance, accessibility, backups, auditability, integrations, and scalability where relevant.

6. DEFINE THE ADMIN EXPERIENCE
Include the operational tools needed to manage users, content, settings, transactions, reports, and platform activity as applicable.

7. IDENTIFY RISKS AND OPEN QUESTIONS
Call out missing information, complex workflows, third-party dependencies, and decisions that need confirmation.

8. RECOMMEND A DELIVERY ROADMAP
Suggest sensible phases and explain dependencies. Do not invent delivery estimates without enough information.

OUTPUT FORMAT
- Product overview
- Suggested project name, if needed
- User roles
- Modules and detailed features
- MVP scope
- Later-phase features
- Non-functional requirements
- Risks and assumptions
- Open questions
- Suggested development phases

Be specific and practical. Do not add features simply to make the product appear comprehensive. Optimize for a coherent, buildable product that solves the stated problem.
```

## Usage notes

Replace the bracketed context with what you know. It is fine to leave unknown details blank; the assistant should identify assumptions and ask focused questions.

## Expected outcome

A structured feature specification that can be reviewed, estimated, and handed to a design or development team.
