const themeKey = 'thinks-theme';
const root = document.documentElement;

try {
  const saved = localStorage.getItem(themeKey);
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
} catch {
  // O tema do sistema continua valendo se o armazenamento estiver bloqueado.
}

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('#tema');
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  const sync = () => button.setAttribute('aria-pressed', String(isDark()));

  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    sync();
    try {
      localStorage.setItem(themeKey, root.dataset.theme);
    } catch {
      // Ainda funciona durante a visita à página atual.
    }
  });

  system.addEventListener('change', sync);
  sync();
  button.hidden = false;
});

document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('#menu');
  const sidebar = document.querySelector('#sidebar');
  const mobile = matchMedia('(max-width: 42rem)');
  const setExpanded = (expanded) => {
    button.setAttribute('aria-expanded', String(expanded));
    sidebar.hidden = mobile.matches && !expanded;
  };

  button.hidden = false;
  setExpanded(false);
  mobile.addEventListener('change', () => setExpanded(false));

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    setExpanded(!open);
  });

  document.querySelector('#conteudo').addEventListener('focusin', () => setExpanded(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      button.focus();
    }
  });
});
