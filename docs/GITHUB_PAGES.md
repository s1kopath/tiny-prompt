# GitHub Pages deployment

This project builds a fully static site. It is compatible with GitHub Pages project sites.

## Recommended setup

1. In GitHub, go to **Settings → Pages**.
2. Choose **GitHub Actions** as the source.
3. Ensure Actions are enabled for the repository.
4. Push to `main` or run the **Deploy to GitHub Pages** workflow manually.

## Configuration

The build uses these environment variables:

| Variable | Default | Purpose |
|---|---|---|
| `PUBLIC_SITE_URL` | `https://s1kopath.github.io/tiny-prompt/` | Canonical site URL |
| `PUBLIC_BASE_PATH` | `/tiny-prompt` | Base path for project sites |
| `PUBLIC_GITHUB_URL` | `https://github.com/s1kopath/tiny-prompt` | Repository link |

If you rename the repository or use a custom domain, update `PUBLIC_SITE_URL` and `PUBLIC_BASE_PATH` in the workflow or repository variables.

## Local verification

```bash
npm install
PUBLIC_SITE_URL=https://example.com PUBLIC_BASE_PATH=/ npm run build
npm run preview
```

For a project-site simulation:

```bash
PUBLIC_SITE_URL=https://s1kopath.github.io/tiny-prompt/ PUBLIC_BASE_PATH=/tiny-prompt npm run build
npm run preview
```

## Notes

- Do not use server-side redirects.
- Internal links are generated with the configured base path.
- Search uses Pagefind static assets generated during `npm run build`.
- Prompt URLs work on direct navigation and refresh because every prompt is prerendered.
