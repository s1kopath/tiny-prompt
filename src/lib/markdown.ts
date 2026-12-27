import { marked } from 'marked';

marked.setOptions({ gfm: true, breaks: false });

const htmlCache = new Map<string, string>();

export function renderMarkdown(markdown: string): string {
  const cached = htmlCache.get(markdown);
  if (cached) return cached;
  const html = marked.parse(markdown, { async: false });
  htmlCache.set(markdown, html);
  return html;
}
