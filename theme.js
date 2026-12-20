(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let chosen;
  try { chosen = localStorage.getItem('color-theme'); } catch {}
  function update() {
    const theme = chosen || (system.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    const button = document.getElementById('theme');
    if (button) {
      button.hidden = false;
      button.title = root.lang === 'zh-CN' ? (theme === 'dark' ? '切换至浅色模式' : '切换至深色模式') : 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode';
      button.setAttribute('aria-label', button.title);
    }
  }
  update();
  system.addEventListener('change', update);
  document.addEventListener('DOMContentLoaded', () => {
    update();
    document.getElementById('theme')?.addEventListener('click', () => {
      chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('color-theme', chosen); } catch {}
      update();
    });
  });
})();

