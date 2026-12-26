// The parts of the shell that Tabler's script does not know: sidebar, colour scheme, password field.
(() => {
  const root = document.documentElement;
  const sidebar = document.getElementById('sidebar');
  const toggle = document.querySelector('[data-sidebar-toggle]');
  const narrow = matchMedia('(width < 768px)');

  // Basecoat's script opens and closes the sidebar. It reads the first state from the attribute.
  if (sidebar && toggle) {
    if (root.dataset.sidebar === 'closed') sidebar.dataset.initialOpen = 'false';
    toggle.addEventListener('click', () => {
      sidebar.toggle();
      if (narrow.matches) return;
      root.dataset.sidebar = sidebar.ariaHidden === 'true' ? 'closed' : 'open';
      try {
        localStorage.setItem('starlette-admin-basecoat.sidebar', root.dataset.sidebar);
      } catch {
        // Then the state lasts until the next page.
      }
    });
  }
  addEventListener('load', () => requestAnimationFrame(() => root.setAttribute('data-ready', '')));

  const choices = document.querySelectorAll('[data-theme-choice]');
  const mark = () => {
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', choice.dataset.themeChoice === root.dataset.theme);
    }
  };
  for (const choice of choices) {
    choice.addEventListener('click', () => {
      dispatchEvent(new CustomEvent('starlette-admin-basecoat:theme', { detail: choice.dataset.themeChoice }));
      mark();
    });
  }
  mark();

  for (const button of document.querySelectorAll('[data-password-toggle]')) {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.getAttribute('aria-controls'));
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', show);
    });
  }
})();
