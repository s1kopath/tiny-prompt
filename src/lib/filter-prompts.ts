interface FilterState {
  q: string;
  category: string;
  type: string;
  tool: string;
  tag: string;
  sort: string;
}

function readState(): FilterState {
  const params = new URLSearchParams(window.location.search);
  return {
    q: (params.get('q') ?? '').trim().toLowerCase(),
    category: params.get('category') ?? '',
    type: params.get('type') ?? '',
    tool: params.get('tool') ?? '',
    tag: params.get('tag') ?? '',
    sort: params.get('sort') ?? 'title',
  };
}

export function initPromptFilters() {
  const grid = document.querySelector<HTMLElement>('[data-prompt-grid]');
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-prompt-card]'));
  const count = document.querySelector<HTMLElement>('[data-result-count]');
  const empty = document.querySelector<HTMLElement>('[data-empty-state]');
  if (!cards.length) return;

  const matches = (card: HTMLElement, state: FilterState) => {
    const data = card.dataset;
    if (state.q && !state.q.split(/\s+/).every((term) => (data.search ?? '').includes(term))) return false;
    if (state.category && data.category !== state.category) return false;
    if (state.type && data.type !== state.type) return false;
    if (state.tool && !(data.tools ?? '').split(' ').includes(state.tool)) return false;
    if (state.tag && !(data.tags ?? '').split(' ').includes(state.tag)) return false;
    return true;
  };

  const comparators: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
    title: (a, b) => (a.dataset.title ?? '').localeCompare(b.dataset.title ?? ''),
    updated: (a, b) => (b.dataset.updated ?? '').localeCompare(a.dataset.updated ?? ''),
    featured: (a, b) => Number(b.dataset.featured ?? 0) - Number(a.dataset.featured ?? 0) || (a.dataset.title ?? '').localeCompare(b.dataset.title ?? ''),
  };

  const apply = () => {
    const state = readState();
    const compare = comparators[state.sort] ?? comparators.title;
    let visible = 0;
    [...cards].sort(compare).forEach((card) => {
      const show = matches(card, state);
      card.hidden = !show;
      grid.appendChild(card);
      if (show) {
        visible += 1;
        const index = card.querySelector('.card-index');
        if (index) index.textContent = `№ ${String(visible).padStart(2, '0')}`;
      }
    });
    if (count) count.textContent = String(visible);
    if (empty) empty.hidden = visible > 0;
  };

  apply();
  window.addEventListener('popstate', apply);
  document.addEventListener('prompt-filters:change', apply);
}
