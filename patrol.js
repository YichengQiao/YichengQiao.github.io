// The three stories are ordinary fragment links and native disclosures without JS.
(() => {
  const activity = document.getElementById('activity-scope');
  const changes = document.getElementById('changes');
  const zh = document.documentElement.lang === 'zh-CN';
  if (activity && changes) {
    // The original merged-PR search omitted two repositories. No records is not a count of zero.
    const missing = [...activity.querySelectorAll('tbody tr')]
      .filter(row => row.querySelector('.unlisted')).map(row => row.dataset.project);
    const markOutsideScope = () => {
      if (!changes.querySelector('[data-kind="pr"][aria-pressed="true"]')) return;
      for (const slug of missing) {
        const option = changes.querySelector('option[value="' + slug + '"]');
        if (option?.disabled) option.label = option.text + (zh ? '（未收录）' : ' (not covered)');
      }
    };
    new MutationObserver(markOutsideScope).observe(changes, {
      attributes: true, subtree: true, attributeFilter: ['open','aria-pressed','disabled']
    });
  }
  const trail = document.getElementById('bug-trail');
  if (!trail) return;
  const list = trail.querySelector('.trail-stops');
  const tabs = [...list.querySelectorAll('a[data-stop]')];
  const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
  if (!tabs.length || !panels.every(Boolean)) return;

  const language = document.querySelector('.language');
  const otherPage = language.getAttribute('href');
  const seen = new Set();
  const bonus = trail.querySelector('.trail-bonus a');
  const visited = document.documentElement.lang === 'zh-CN' ? '已看过' : 'Viewed';
  function syncLanguage() {
    const hash = location.hash;
    const path = location.protocol === 'file:' ? otherPage : otherPage.replace(/index\.html$/, '');
    language.setAttribute('href', path + (document.getElementById(hash.slice(1)) ? hash : ''));
  }

  function select(index, userInitiated) {
    const current = tabs[index];
    trail.dataset.current = current.dataset.stop;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (userInitiated) {
      current.focus({preventScroll: true});
      // A stop can be shared or opened in the other language. Do not fill the Back stack.
      try { history.replaceState(history.state, '', current.hash); } catch {}
    }
    syncLanguage();
  }

  function followLink() {
    if (activity && location.hash === '#activity-scope') activity.open = true;
    const index = tabs.findIndex(tab => tab.hash === location.hash);
    if (index < 0) {
      syncLanguage();
      return;
    }
    select(index, false);
    trail.scrollIntoView({block: 'start'});
  }

  list.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = 0;
    // Session-only stamps. No counters, storage or network calls.
    const answer = panels[i].querySelector('details');
    answer.addEventListener('toggle', () => {
      if (!answer.open || seen.has(i)) return;
      seen.add(i);
      tab.dataset.visited = 'true';
      tab.setAttribute('aria-label', tab.textContent.trim() + ' · ' + visited);
      if (seen.size === tabs.length) bonus.hidden = false;
    });
    tab.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(i, true);
    });
    tab.addEventListener('keydown', event => {
      const end = tabs.length - 1;
      const targets = {ArrowLeft: i ? i - 1 : end, ArrowRight: i < end ? i + 1 : 0, Home: 0, End: end};
      if (event.key === ' ') {
        event.preventDefault();
        select(i, true);
      } else if (Object.hasOwn(targets, event.key)) {
        event.preventDefault();
        select(targets[event.key], true);
      }
    });
  });
  select(0, false);
  window.addEventListener('hashchange', followLink);
  followLink();
})();
