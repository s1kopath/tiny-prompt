# tiny-prompt

**Small prompts. Better results.**

A growing collection of practical, reusable AI prompts for software development, UI/UX design, product planning, project management, QA, and everyday work.

This repository is a Markdown-first prompt library and a static website generated from the files in `prompts/`.

## Live website

The site is built for GitHub Pages. The production URL will be available after deployment.

## Why tiny-prompt?

Not every task needs a complicated prompt. Sometimes a small, well-structured instruction can make a huge difference.

The goal is to keep useful prompts accessible, reusable, and easy to share.

## Technology stack

- Astro static site generator
- TypeScript
- Tailwind CSS
- Astro Content Collections
- Pagefind search
- Lucide icons

## Project structure

```text
prompts/          # Markdown prompt content (canonical source)
templates/        # Starter templates for new prompts
src/              # Astro site source
  pages/          # Routes
  components/     # Reusable UI components
  lib/            # Prompt loading, config, search helpers
  styles/         # Global CSS
docs/             # Contribution and deployment guides
public/           # Static assets
```

## Local development

```bash
npm install
npm run dev
```

Open the local URL printed by Astro.

## Production build

```bash
npm run build
npm run preview
```

The build generates `dist/` and runs Pagefind indexing.

## Adding a prompt

See [docs/ADDING_PROMPTS.md](docs/ADDING_PROMPTS.md) for a step-by-step guide.

Short version:

1. Create a Markdown file under `prompts/<category>/<subcategory>/`.
2. Add the required frontmatter.
3. Include a `## Prompt` section.
4. Build and preview.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Unless a prompt states otherwise, this repository is shared under the [Creative Commons Attribution 4.0 International License](LICENSE).

You may use, adapt, and share the prompts with appropriate attribution.

---

*Collected, tested, and continuously improved through real-world use.*
