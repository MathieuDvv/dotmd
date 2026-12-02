// One theme per tab, shared by the app and its standalone guides.
(() => {
  const themes = ['globe', 'ghost', 'heart'];
  const key = 'dotmd:cover';
  const entry = document.currentScript.hasAttribute('data-app');
  const choose = options => options[Math.floor(Math.random() * options.length)];
  let saved;
  try { saved = sessionStorage.getItem(key); } catch { /* Storage can be disabled. */ }

  const { dotmdNextCover, ...historyState } = history.state || {};
  const forced = entry && themes.includes(dotmdNextCover);
  const reload = entry && performance.getEntriesByType('navigation')[0]?.type === 'reload';
  const theme = forced ? dotmdNextCover : reload || !themes.includes(saved) ? choose(themes) : saved;
  if (forced) history.replaceState(historyState, '');
  document.documentElement.dataset.cover = theme;
  try { sessionStorage.setItem(key, theme); } catch { /* The current page still has its theme. */ }

  if (entry) {
    document.addEventListener('click', event => {
      if (!event.target.closest('[data-refresh-theme]')) return;
      const next = choose(themes.filter(option => option !== theme));
      history.replaceState({ ...history.state, dotmdNextCover: next }, '');
      location.reload();
    });
  }
})();
