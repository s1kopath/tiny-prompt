# Agent instructions for tiny-prompt

## What this project is

tiny-prompt is a static, Markdown-first prompt library. The `prompts/` directory is the canonical content source. The Astro site is generated from those Markdown files at build time.

## Architecture

- `prompts/` — prompt content. Each prompt is a Markdown file with YAML frontmatter.
- `src/content.config.ts` — Astro content collection schema for prompts.
- `src/lib/prompts.ts` — prompt loading, section parsing, categories, sorting, and path helpers.
- `src/lib/config.ts` — site metadata, category metadata, and base-path helper.
- `src/pages/` — static routes: home, prompt directory, categories, prompt details, docs, search.
- `src/components/` — reusable Astro components.
- `templates/` — starter Markdown templates for new prompts.
- `docs/` — human-facing contribution and format documentation.

## Technology stack

- Astro 7 static output
- TypeScript strict mode
- Tailwind CSS 4 via Vite
- Pagefind for full-text search
- Lucide icons via `@lucide/astro`
- GitHub Pages compatible static build

## Non-negotiable rules

1. Always inspect existing files before making changes.
2. Never create a duplicate prompt without checking the collection.
3. Never hardcode individual prompt data into frontend components.
4. Never remove or rewrite existing prompt content without a clear reason.
5. Keep Markdown under `prompts/` as the single source of truth.
6. Follow the frontmatter schema in `src/content.config.ts` and `docs/PROMPT_FORMAT.md`.
7. Ensure new prompts are automatically discoverable by the build.
8. Update documentation when architecture or conventions change.
9. Preserve GitHub Pages compatibility: static output, configurable base path, no server runtime.
10. Run the production build before considering work complete.
11. Do not add unnecessary backend services or dependencies.
12. Do not invent metadata or claim tests passed without running them.

## Adding a prompt

Create a Markdown file under the correct `prompts/<category>/<subcategory>/` folder. Use lowercase hyphenated filenames. Include the required frontmatter and a `## Prompt` section. See `docs/ADDING_PROMPTS.md` and `templates/`.

## Adding a category

Create a top-level folder under `prompts/`. The site discovers categories automatically. Add a human-readable name and description in `src/lib/config.ts` if the default title-casing is not enough.

## Commands

```bash
npm install
npm run dev
npm run dev:foreground
npm run check
npm run build
npm run preview
```

## Verification

- `npm run check` must pass.
- `npm run build` must generate `dist/` without errors.
- Check prompt pages, category pages, search, filters, copy buttons, dark mode, and responsive layouts.
- Verify internal links respect the configured base path.

## Deployment

The site is configured for GitHub Pages. Set `PUBLIC_SITE_URL` and `PUBLIC_BASE_PATH` when the repository name or domain differs from the defaults. See `docs/GITHUB_PAGES.md`.

## Git conventions

- Never commit on your own initiative. Always ask the user for approval before committing, and wait for an explicit go-ahead.
- When committing, use a proper conventional format: a short imperative subject line (e.g. `feat:`, `fix:`, `docs:` as appropriate) focusing on the "why", with a blank line and an optional body explaining context. Keep it concise.
- Do not add `Co-Authored-By` trailers or "Generated with" footers to commit messages.
