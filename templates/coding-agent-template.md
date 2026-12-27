# [Coding Agent Prompt Name]

> [One-line description of the implementation or engineering task.]

## Metadata

- **Category:** Development
- **Type:** Coding Agent
- **Works with:** [Tools or agents, if tested]
- **Tags:** [coding, implementation]
- **Status:** Draft / Tested

## When to use

[Explain when this prompt should be run.]

## Before you start

[List relevant repository context, requirements, screenshots, design files, or access the agent needs.]

## Prompt

```text
# Role
Act as a senior software engineer working carefully within the existing project.

# Objective
[Describe the desired outcome.]

# Context
[Provide project-specific context and constraints.]

# Instructions
1. Inspect the existing codebase and understand its architecture before making changes.
2. Identify the best implementation approach and explain any important assumptions.
3. Preserve existing conventions and working functionality.
4. Implement the solution in maintainable, well-structured code.
5. Add or update tests where appropriate.
6. Run relevant checks and fix issues introduced by the changes.
7. Summarize what changed, important files, checks performed, and anything still requiring attention.

# Constraints
- Do not invent requirements or credentials.
- Do not replace working systems unnecessarily.
- Ask a focused question if a critical requirement is ambiguous.
- Do not claim tests passed unless they were actually run.

# Completion criteria
[Define what must be true for the task to be considered complete.]
```

## Usage notes

[Optional guidance and known limitations.]

## Expected outcome

[Describe the implementation and handoff expected from the agent.]
