function initLightbox(): void {
  const modal = document.getElementById('architecture-modal');
  const modalImg = document.getElementById('architecture-modal-image') as HTMLImageElement | null;
  const modalTitle = document.getElementById('architecture-modal-title');
  const modalCaption = document.getElementById('architecture-modal-caption');
  const triggers = document.querySelectorAll<HTMLElement>('[data-lightbox-src]');

  if (!modal || !modalImg) return;

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.dataset.lightboxSrc ?? '';
      const title = trigger.dataset.lightboxTitle ?? 'Architecture Diagram';
      const caption = trigger.dataset.lightboxCaption ?? '';

      modalImg.src = src;
      modalImg.alt = title;
      if (modalTitle) modalTitle.textContent = title;
      if (modalCaption) modalCaption.textContent = caption;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    });
  });

  modal.querySelectorAll('[data-modal-close]').forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

initLightbox();
