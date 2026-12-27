// The parts of the shell that Tabler's script does not know: sidebar, colour scheme, password field.
(() => {
  const root = document.documentElement;

  // Basecoat's script opens and closes the sidebar. It reads the first state from the attribute.
  const setUpSidebar = (toggle, sidebar) => {
    const narrow = matchMedia('(width < 768px)');
    const reset = () => (!narrow.matches && root.dataset.sidebar !== 'closed' ? sidebar.open() : sidebar.close());

    sidebar.dataset.initialOpen = root.dataset.sidebar !== 'closed';
    addEventListener('load', () => requestAnimationFrame(() => root.setAttribute('data-ready', '')));
    narrow.addEventListener('change', reset);
    // Basecoat leaves the page behind the open drawer to screen readers.
    new MutationObserver(() => {
      document.getElementById('content').inert = narrow.matches && sidebar.ariaHidden === 'false';
    }).observe(sidebar, { attributeFilter: ['aria-hidden'] });
    // Back to a page that the browser has kept
    addEventListener('pageshow', (event) => event.persisted && reset());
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
  };

  const setUpColourScheme = (choices) => {
    const mark = () => {
      for (const choice of choices) {
        choice.setAttribute('aria-pressed', choice.dataset.themeChoice === root.dataset.theme);
      }
    };

    mark();
    new MutationObserver(mark).observe(root, { attributeFilter: ['data-theme'] });
    for (const choice of choices) {
      choice.addEventListener('click', () => {
        dispatchEvent(new CustomEvent('starlette-admin-basecoat:theme', { detail: choice.dataset.themeChoice }));
      });
    }
  };

  const setUpPassword = (button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.getAttribute('aria-controls'));
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', show);
    });
  };

  const toggle = document.querySelector('[data-sidebar-toggle]');
  const sidebar = document.getElementById('sidebar');
  if (toggle && sidebar) setUpSidebar(toggle, sidebar);
  setUpColourScheme(document.querySelectorAll('[data-theme-choice]'));
  document.querySelectorAll('[data-password-toggle]').forEach(setUpPassword);
})();

// The text in TinyMCE is a page of its own, out of reach of the stylesheets: it gets the colours of its frame.
addEventListener('DOMContentLoaded', () => {
  if (!window.tinymce) return;
  const paint = (editor) => {
    // A new element has the new colours at once. The frame itself may still be in a transition.
    const area = editor.getContainer().querySelector('.tox-edit-area');
    const sample = area.cloneNode();
    area.after(sample);
    const { color, backgroundColor } = getComputedStyle(sample);
    Object.assign(editor.getBody().style, { color, backgroundColor });
    editor.getDoc().documentElement.style.colorScheme = document.documentElement.dataset.bsTheme;
    sample.remove();
  };
  const watch = (editor) => (editor.initialized ? paint(editor) : editor.on('init', () => paint(editor)));
  tinymce.get().forEach(watch);
  tinymce.on('AddEditor', ({ editor }) => watch(editor));
  const repaint = () => tinymce.get().filter((editor) => editor.initialized).forEach(paint);
  new MutationObserver(repaint).observe(document.documentElement, { attributeFilter: ['data-bs-theme'] });
});
