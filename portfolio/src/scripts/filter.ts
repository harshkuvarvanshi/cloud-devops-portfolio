import { createPaginator } from './paginate';

function initProjectFilters(): void {
  const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const grid = document.getElementById('projects-grid');
  const paginationEl = document.getElementById('projects-pagination');

  if (!filterButtons.length || !grid) return;

  let activeCategory = 'All';

  const setActiveChip = (activeBtn: HTMLButtonElement) => {
    filterButtons.forEach((btn) => {
      const isSelected = btn === activeBtn;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.classList.toggle('border-accent', isSelected);
      btn.classList.toggle('bg-accent-soft', isSelected);
      btn.classList.toggle('text-accent', isSelected);

      btn.classList.toggle('border-border-strong', !isSelected);
      btn.classList.toggle('bg-surface', !isSelected);
      btn.classList.toggle('text-text', !isSelected);
    });
  };

  const paginator = paginationEl
    ? createPaginator({
        container: grid,
        itemSelector: '[data-project-card]',
        paginationEl,
        matchesFilter: (card) => {
          if (activeCategory === 'All') return true;
          const categories: string[] = JSON.parse(card.dataset.categories ?? '[]');
          return categories.includes(activeCategory);
        },
      })
    : null;

  const applyFilter = (selected: string) => {
    const matchingBtn =
      Array.from(filterButtons).find((b) => b.dataset.filter === selected) ?? filterButtons[0];
    setActiveChip(matchingBtn);

    activeCategory = matchingBtn.dataset.filter ?? 'All';

    if (paginator) {
      paginator.refresh(true);
      return;
    }

    grid.querySelectorAll<HTMLElement>('[data-project-card]').forEach((card) => {
      const categories: string[] = JSON.parse(card.dataset.categories ?? '[]');
      const visible = activeCategory === 'All' || categories.includes(activeCategory);
      card.classList.toggle('hidden', !visible);
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter ?? 'All');
    });
  });

  const initialCategory = new URLSearchParams(window.location.search).get('category');
  if (initialCategory) {
    applyFilter(initialCategory);
  }
}

initProjectFilters();
