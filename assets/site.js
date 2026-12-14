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
  const defaultLanguage = document.documentElement.dataset.defaultLanguage;
  const alternates = new Map(
    [...document.head.querySelectorAll('link[rel="alternate"][hreflang]')].map((link) => [link.hreflang, link])
  );

  function availableLanguage(language, hasVersion) {
    return [language, ...(language === defaultLanguage ? [] : ['en']), defaultLanguage].find(hasVersion);
  }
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
      const code = availableLanguage(language, (candidate) => Object.hasOwn(versions, candidate));
      const version = versions[code];
      const destination = version || original;
      link.href = destination.href;
      link.textContent = destination.title;
      link.lang = version ? code : original.lang;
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

    const alternate = alternates.get(availableLanguage(language, (candidate) => alternates.has(candidate)));
    if (alternate && new URL(alternate.href).pathname !== location.pathname) location.assign(alternate.href);
  });

  document.querySelectorAll('.contact form').forEach((form) => {
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[data-contact-status]');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (button.disabled) return;
      button.disabled = true;
      status.textContent = '';
      let statusKey = 'contact_error';
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        const result = await response.json();
        if (response.ok && result.success) {
          form.reset();
          statusKey = 'contact_sent';
        }
      } catch {
        // Mantém o texto preenchido para o usuário tentar de novo.
      } finally {
        status.dataset.ui = statusKey;
        status.lang = selector.value;
        status.textContent = copy[selector.value][statusKey];
        button.disabled = false;
      }
    });
  });
});
