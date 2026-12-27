export function initSearchDialog(baseUrl: string) {
  const dialog = document.querySelector<HTMLElement>('[data-search-dialog]');
  const input = document.querySelector<HTMLInputElement>('#global-search-input');
  const results = document.querySelector<HTMLElement>('[data-search-results]');
  if (!dialog || !input || !results) return;
  const resultsEl = results;

  let index: Array<Record<string, string>> = [];
  let activeIndex = -1;
  let loaded = false;

  const open = () => {
    dialog.classList.remove('hidden');
    dialog.setAttribute('aria-hidden', 'false');
    input.focus();
    if (!loaded) {
      loaded = true;
      fetch(`${baseUrl.replace(/\/$/, '')}/search-index.json`)
        .then((response) => response.json())
        .then((data) => { index = data; render(''); })
        .catch(() => { resultsEl.innerHTML = '<p class="p-4 text-sm text-[var(--color-ink-soft)]">Search is unavailable. Browse the prompt directory instead.</p>'; });
    } else {
      render(input.value);
    }
  };

  const close = () => {
    dialog.classList.add('hidden');
    dialog.setAttribute('aria-hidden', 'true');
    activeIndex = -1;
  };

  document.querySelectorAll('[data-open-search]').forEach((button) => button.addEventListener('click', open));
  document.querySelector('[data-search-close]')?.addEventListener('click', close);
  document.querySelector('[data-search-backdrop]')?.addEventListener('click', close);

  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open();
    }
    if (event.key === 'Escape' && !dialog.classList.contains('hidden')) close();
  });

  function render(query: string) {
    activeIndex = -1;
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) {
      resultsEl.innerHTML = '<p class="p-4 text-sm text-[var(--color-ink-soft)]">Type to search prompts, tags, tools, and categories.</p>';
      return;
    }
    const matches = index
      .map((item) => ({ item, score: score(item, terms) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    if (!matches.length) {
      resultsEl.innerHTML = '<p class="p-4 text-sm text-[var(--color-ink-soft)]">No prompts match that search.</p>';
      return;
    }

    resultsEl.innerHTML = matches.map(({ item }, resultIndex) => `
      <a class="block px-3 py-3 hover:bg-[var(--color-paper-strong)]" href="${item.url}" data-result="${resultIndex}">
        <span class="block font-bold">${highlight(item.title ?? '', terms)}</span>
        <span class="mt-1 block text-sm text-[var(--color-ink-soft)]">${highlight(item.description ?? '', terms)}</span>
        <span class="mt-2 block text-xs uppercase tracking-[0.12em] text-[var(--color-accent)]">${item.category ?? ''}</span>
      </a>
    `).join('');

    resultsEl.querySelectorAll<HTMLAnchorElement>('[data-result]').forEach((link) => {
      link.addEventListener('mouseenter', () => setActive(Number(link.dataset.result)));
    });
  }

  function score(item: Record<string, string>, terms: string[]) {
    const haystack = `${item.title ?? ''} ${item.description ?? ''} ${item.category ?? ''} ${item.tags ?? ''} ${item.tools ?? ''} ${item.content ?? ''}`.toLowerCase();
    return terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
  }

  function highlight(text: string, terms: string[]) {
    let safe = escapeHtml(text);
    for (const term of terms) {
      if (!term) continue;
      safe = safe.replace(new RegExp(escapeRegExp(term), 'gi'), '<mark class="search-highlight">$&</mark>');
    }
    return safe;
  }

  function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);
  }

  function escapeRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function setActive(indexValue: number) {
    activeIndex = indexValue;
    resultsEl.querySelectorAll('[data-result]').forEach((link, linkIndex) => {
      link.classList.toggle('bg-[var(--color-paper-strong)]', linkIndex === indexValue);
    });
  }

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('keydown', (event) => {
    const links = [...resultsEl.querySelectorAll<HTMLAnchorElement>('[data-result]')];
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(Math.min(activeIndex + 1, links.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(Math.max(activeIndex - 1, 0));
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      links[activeIndex]?.click();
    }
  });
}
