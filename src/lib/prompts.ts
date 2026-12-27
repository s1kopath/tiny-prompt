import { getCollection, type CollectionEntry } from 'astro:content';
import { categoryMeta, categoryOrder, withBase } from './config';

export type PromptEntry = CollectionEntry<'prompts'>;

const sectionPattern = /^## (When to use|What you need to provide|Prompt|Usage notes|Expected outcome)\s*$/;
const knownSections = new Set([
  'When to use',
  'What you need to provide',
  'Prompt',
  'Usage notes',
  'Expected outcome',
]);

function sliceSection(body: string, section: string): string {
  const lines = body.split('\n');
  const startIndex = lines.findIndex((line) => line.trim() === `## ${section}`);
  if (startIndex === -1) return '';

  let endIndex = lines.length;
  for (let index = startIndex + 1; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line) continue;
    if (line.trim().match(sectionPattern) && knownSections.has(line.trim().slice(3))) {
      endIndex = index;
      break;
    }
  }

  return lines.slice(startIndex + 1, endIndex).join('\n').trim();
}

function stripPromptFence(markdown: string): string {
  const lines = markdown.split('\n');
  const firstFence = lines.findIndex((line) => /^```[a-zA-Z0-9_-]*\s*$/.test(line.trim()));
  if (firstFence === -1) return markdown.trim();

  const closingFence = lines.findIndex((line, index) => index > firstFence && line.trim() === '```');
  const end = closingFence === -1 ? lines.length : closingFence;
  return lines.slice(firstFence + 1, end).join('\n').trim();
}

export async function getPrompts(): Promise<PromptEntry[]> {
  const prompts = await getCollection('prompts');
  const byId = new Map<string, PromptEntry>();

  for (const prompt of prompts) {
    const previous = byId.get(prompt.id);
    if (previous) {
      throw new Error(`Duplicate prompt route/id detected: ${prompt.id}`);
    }
    byId.set(prompt.id, prompt);
  }

  return [...byId.values()];
}

export function getSections(body: string) {
  const promptMarkdown = stripPromptFence(sliceSection(body, 'Prompt'));
  const usageNotes = sliceSection(body, 'Usage notes');
  const expectedOutcome = sliceSection(body, 'Expected outcome');
  const whenToUse = sliceSection(body, 'When to use');
  const whatToProvide = sliceSection(body, 'What you need to provide');

  return {
    promptMarkdown,
    whenToUse,
    whatToProvide,
    usageNotes,
    expectedOutcome,
    hasNotes: Boolean(usageNotes || expectedOutcome || whenToUse || whatToProvide),
  };
}

export function getCategories(prompts: PromptEntry[]) {
  const counts = new Map<string, number>();
  for (const prompt of prompts) {
    counts.set(prompt.data.category, (counts.get(prompt.data.category) ?? 0) + 1);
  }

  const categories = [...counts.entries()].map(([slug, count]) => {
    const configured = categoryMeta[slug];
    return {
      slug,
      name: configured?.name ?? slug.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
      description: configured?.description ?? 'Practical prompts for this area of work.',
      count,
    };
  });

  const preferredOrder = new Map<string, number>(categoryOrder.map((slug, index) => [slug, index]));
  return categories.sort((a, b) => {
    const aIndex = preferredOrder.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const bIndex = preferredOrder.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
    return aIndex - bIndex || a.name.localeCompare(b.name);
  });
}

export function getCategory(slug: string, prompts: PromptEntry[]) {
  return getCategories(prompts).find((category) => category.slug === slug);
}

export function sortPrompts(prompts: PromptEntry[], sort: 'title' | 'updated' | 'featured' = 'title') {
  return [...prompts].sort((a, b) => {
    if (sort === 'updated') {
      const aDate = a.data.updated?.getTime() ?? 0;
      const bDate = b.data.updated?.getTime() ?? 0;
      return bDate - aDate || a.data.title.localeCompare(b.data.title);
    }
    if (sort === 'featured') {
      return Number(b.data.featured) - Number(a.data.featured) || a.data.title.localeCompare(b.data.title);
    }
    return a.data.title.localeCompare(b.data.title);
  });
}

export function promptPath(prompt: PromptEntry) {
  return withBase(`/prompts/${prompt.id}/`);
}

export function categoryPath(category: string) {
  return withBase(`/categories/${category}/`);
}

export function promptSourcePath(prompt: PromptEntry) {
  return `prompts/${prompt.id}.md`;
}
