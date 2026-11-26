import { useEffect, useState } from 'react';
import { resolveTheme } from '../lib/loop-guide.js';

const clockFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false,
});

export function useTheme() {
  const [theme, setTheme] = useState('auto');
  const [night, setNight] = useState(false);
  const [clock, setClock] = useState('');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('margin-theme');
      if (['light', 'dark', 'auto'].includes(saved)) setTheme(saved);
    } catch { /* The theme still works when storage is disabled. */ }
  }, []);
  useEffect(() => {
    function update() {
      const now = new Date();
      const color = resolveTheme(theme, now.getHours());
      document.documentElement.dataset.theme = color;
      setNight(color === 'dark');
      setClock(clockFormat.format(now) + ' IST');
    }
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, [theme]);
  function changeTheme(choice) {
    setTheme(choice);
    try { localStorage.setItem('margin-theme', choice); } catch {}
  }
  return { theme, changeTheme, night, clock };
}
