# Contributing to tiny-prompt

Thanks for helping make tiny-prompt more useful.

The goal is to build a collection of practical, reusable prompts that solve real-world problems.

## Quick start

1. Search the existing prompts to avoid duplicates.
2. Copy a template from `templates/`.
3. Create a Markdown file under the correct `prompts/<category>/<subcategory>/` folder.
4. Fill in the YAML frontmatter and prompt sections.
5. Run `npm run check` and `npm run build`.
6. Open a pull request.

## Contribution guidelines

- Keep prompts clear and easy to understand.
- Use descriptive lowercase filenames with hyphens.
- Place prompts in the most relevant category.
- Follow the schema in `docs/PROMPT_FORMAT.md`.
- Keep prompts reusable; avoid tying them to one project unless that is their purpose.
- Include usage notes when additional context is helpful.
- Avoid duplicates and prompts that make vague promises.
- Never include private credentials, API keys, personal data, or confidential project information.

## Documentation

- [How to add a prompt](docs/ADDING_PROMPTS.md)
- [Prompt format reference](docs/PROMPT_FORMAT.md)
- [GitHub Pages deployment](docs/GITHUB_PAGES.md)

## Quality checklist

A good prompt should be:

- **Practical:** It addresses a recognizable task.
- **Reusable:** It works beyond one narrow situation where possible.
- **Clear:** Its instructions and expected inputs are understandable.
- **Actionable:** It guides the AI toward a useful result.
- **Honest:** It does not promise guaranteed outcomes or claim untested compatibility.

Quality over quantity!
