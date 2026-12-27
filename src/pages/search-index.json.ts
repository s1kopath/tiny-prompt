import { getPrompts, getSections, promptPath } from '../lib/prompts';
import { categoryMeta } from '../lib/config';

export async function GET() {
  const prompts = await getPrompts();
  const index = prompts.map((prompt) => ({
    title: prompt.data.title,
    description: prompt.data.description,
    category: categoryMeta[prompt.data.category]?.name ?? prompt.data.category,
    url: promptPath(prompt),
    tags: prompt.data.tags.join(' '),
    tools: prompt.data.tools.join(' '),
    content: getSections(prompt.body).promptMarkdown,
  }));

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
