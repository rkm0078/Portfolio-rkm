// This runs before the first paint to avoid a flash when the saved theme is dark.
export const initialThemeScript = `(() => {
  const hour = new Date().getHours();
  let theme = hour >= 7 && hour < 19 ? 'light' : 'dark';
  try {
    const saved = localStorage.getItem('margin-theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch {}
  document.documentElement.dataset.theme = theme;
})();`;
