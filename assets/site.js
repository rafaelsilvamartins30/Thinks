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

document.addEventListener('DOMContentLoaded', () => {
  const selector = document.querySelector('#language');
  const copy = JSON.parse(document.querySelector('#interface-copy').textContent);
  const storageKey = 'thinks-language';
  const preferredLinks = [...document.querySelectorAll('[data-post-versions]')].map((link) => ({
    link,
    versions: JSON.parse(link.dataset.postVersions),
    original: { href: link.getAttribute('href'), title: link.textContent, lang: link.lang }
  }));

  function applyLanguage(language) {
    selector.value = language;
    document.querySelectorAll('[data-ui], [data-ui-label]').forEach((element) => {
      element.lang = language;
      if (element.dataset.ui) element.textContent = copy[language][element.dataset.ui];
      else element.setAttribute('aria-label', copy[language][element.dataset.uiLabel]);
    });

    preferredLinks.forEach(({ link, versions, original }) => {
      const version = versions[language];
      const destination = version || original;
      link.href = destination.href;
      link.textContent = destination.title;
      link.lang = version ? language : original.lang;
      if (new URL(link.href).pathname === location.pathname) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  let saved;
  try {
    saved = localStorage.getItem(storageKey);
  } catch {
    // O seletor ainda funciona nesta página.
  }
  applyLanguage(Object.hasOwn(copy, saved) ? saved : selector.value);
  document.querySelector('#language-control').hidden = false;

  selector.addEventListener('change', () => {
    const language = selector.value;
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // A preferência continua disponível na página atual.
    }
    applyLanguage(language);

    const alternate = [...document.querySelectorAll('.translations a')].find((link) => link.hreflang === language);
    if (alternate && new URL(alternate.href).pathname !== location.pathname) location.assign(alternate.href);
  });
});
