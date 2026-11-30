function showFieldError(field: string, message: string): void {
  const errEl = document.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
  if (!errEl) return;
  if (message) {
    errEl.textContent = message;
    errEl.classList.remove('hidden');
  } else {
    errEl.textContent = '';
    errEl.classList.add('hidden');
  }
}

function initContactForm(): void {
  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  const statusEl = document.getElementById('contact-form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    let valid = true;

    if (name.length < 2) {
      showFieldError('name', 'Please enter your name (at least 2 characters).');
      valid = false;
    } else {
      showFieldError('name', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFieldError('email', 'Please enter a valid email address.');
      valid = false;
    } else {
      showFieldError('email', '');
    }

    if (message.length < 10) {
      showFieldError('message', 'Please enter a brief message (at least 10 characters).');
      valid = false;
    } else {
      showFieldError('message', '');
    }

    if (!valid) {
      statusEl.classList.add('hidden');
      return;
    }

    statusEl.textContent = 'Message validated! Connect your API endpoint or Formspree to send.';
    statusEl.classList.remove('hidden');
    form.reset();
  });
}

initContactForm();
