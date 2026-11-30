export interface PaginatorOptions {
  container: HTMLElement;
  itemSelector: string;
  paginationEl: HTMLElement;
  pageSize?: number;
  itemLabel?: string;
  matchesFilter?: (item: HTMLElement) => boolean;
}

export interface PaginatorInstance {
  refresh: (resetToFirst?: boolean) => void;
  goToPage: (page: number) => void;
  revealItem: (predicate: (item: HTMLElement) => boolean) => void;
}

export function createPaginator(options: PaginatorOptions): PaginatorInstance {
  const { container, itemSelector, paginationEl, matchesFilter } = options;
  const pageSize =
    options.pageSize ??
    Number.parseInt(paginationEl.dataset.pageSize ?? '6', 10);
  const itemLabel =
    options.itemLabel ?? paginationEl.dataset.itemLabel ?? 'items';

  const summaryEl = paginationEl.querySelector<HTMLElement>('[data-pagination-summary]');
  const prevBtn = paginationEl.querySelector<HTMLButtonElement>('[data-page-prev]');
  const nextBtn = paginationEl.querySelector<HTMLButtonElement>('[data-page-next]');
  const numbersEl = paginationEl.querySelector<HTMLElement>('[data-page-numbers]');

  let currentPage = 1;

  const getAllItems = (): HTMLElement[] =>
    Array.from(container.querySelectorAll<HTMLElement>(itemSelector));

  const render = (scrollToContainer = false) => {
    const allItems = getAllItems();
    const matched = matchesFilter ? allItems.filter(matchesFilter) : allItems;
    const total = matched.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const visibleSet = new Set(matched.slice(startIndex, endIndex));

    allItems.forEach((item) => {
      item.classList.toggle('hidden', !visibleSet.has(item));
    });

    if (summaryEl) {
      if (total === 0) {
        summaryEl.textContent = `No matching ${itemLabel}`;
      } else {
        const shownStart = startIndex + 1;
        const shownEnd = Math.min(endIndex, total);
        summaryEl.textContent = `Showing ${shownStart}–${shownEnd} of ${total} ${itemLabel}`;
      }
    }

    paginationEl.classList.toggle('hidden', total <= pageSize);

    if (prevBtn) {
      prevBtn.disabled = currentPage <= 1;
    }
    if (nextBtn) {
      nextBtn.disabled = currentPage >= totalPages;
    }

    if (numbersEl) {
      numbersEl.innerHTML = '';
      for (let p = 1; p <= totalPages; p++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = String(p);
        btn.setAttribute('aria-label', `Page ${p}`);
        btn.setAttribute('aria-current', p === currentPage ? 'page' : 'false');
        btn.className =
          p === currentPage
            ? 'rounded-lg border border-accent bg-accent-soft px-3 py-1.5 font-mono text-xs font-semibold text-accent shadow-[0_0_14px_-4px_var(--color-accent-glow)] cursor-default'
            : 'btn-dynamic rounded-lg border border-border-strong bg-surface px-3 py-1.5 font-mono text-xs font-medium text-text transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:bg-surface-elevated cursor-pointer';
        btn.addEventListener('click', () => {
          if (currentPage !== p) {
            currentPage = p;
            render(true);
          }
        });
        numbersEl.appendChild(btn);
      }
    }

    if (scrollToContainer) {
      const rect = container.getBoundingClientRect();
      if (rect.top < 80) {
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  prevBtn?.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage -= 1;
      render(true);
    }
  });

  nextBtn?.addEventListener('click', () => {
    currentPage += 1;
    render(true);
  });

  render(false);

  return {
    refresh(resetToFirst = false) {
      if (resetToFirst) currentPage = 1;
      render(false);
    },
    goToPage(page: number) {
      currentPage = page;
      render(false);
    },
    revealItem(predicate: (item: HTMLElement) => boolean) {
      const allItems = getAllItems();
      const matched = matchesFilter ? allItems.filter(matchesFilter) : allItems;
      const idx = matched.findIndex(predicate);
      if (idx !== -1) {
        currentPage = Math.floor(idx / pageSize) + 1;
        render(false);
      }
    },
  };
}

export function initDeclarativePaginators(): void {
  document
    .querySelectorAll<HTMLElement>('[data-paginate-container]')
    .forEach((container) => {
      const paginationId = container.dataset.paginationTarget;
      const itemSelector = container.dataset.paginateItem ?? ':scope > *';
      if (!paginationId) return;

      const paginationEl = document.getElementById(paginationId);
      if (!paginationEl) return;

      createPaginator({
        container,
        itemSelector,
        paginationEl,
      });
    });
}
