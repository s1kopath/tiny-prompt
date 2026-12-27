const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path = '/') {
  if (/^https?:\/\//.test(path) || path.startsWith('#') || path.startsWith('mailto:')) return path;
  if (base && (path === base || path.startsWith(`${base}/`))) return path;
  return `${base}${path === '/' ? '/' : path}`;
}

export const site = {
  name: 'tiny-prompt',
  tagline: 'Small prompts. Better results.',
  description:
    'A growing collection of practical, reusable AI prompts for developers, designers, creators, and problem solvers.',
  github: import.meta.env.PUBLIC_GITHUB_URL ?? 'https://github.com/s1kopath/tiny-prompt',
} as const;

export const categoryOrder = [
  'development',
  'design',
  'product',
  'project-management',
  'testing',
  'content',
  'general',
] as const;

export const categoryMeta: Record<string, { name: string; description: string }> = {
  development: {
    name: 'Development',
    description: 'Coding, debugging, refactoring, architecture, and code review.',
  },
  design: {
    name: 'Design',
    description: 'UI/UX, visual identity, interaction, and design critique.',
  },
  product: {
    name: 'Product',
    description: 'Discovery, planning, requirements, strategy, and roadmaps.',
  },
  'project-management': {
    name: 'Project Management',
    description: 'Planning, estimation, communication, reporting, and delivery.',
  },
  testing: {
    name: 'Testing & QA',
    description: 'Test cases, audits, accessibility, regression, and bug reporting.',
  },
  content: {
    name: 'Content',
    description: 'Writing, editing, marketing, and search-focused content.',
  },
  general: {
    name: 'General',
    description: 'Research, brainstorming, decision-making, and productivity.',
  },
};
