import { useState, useEffect } from 'react';
import { THEME_KEY } from '../config/dashboard.config';

export function useTheme() {
  const [isDark, setIsDark] = useState<boolean>(
    () => (localStorage.getItem(THEME_KEY) ?? 'light') === 'dark'
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggle = () => setIsDark(prev => !prev);

  return { isDark, toggle };
}
