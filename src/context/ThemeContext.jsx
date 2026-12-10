import { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('ssk_theme_v2', 'dark');

  useEffect(() => {
    try {
      window.localStorage.removeItem('ssk_theme');
    } catch {
      // Ignore storage cleanup errors
    }
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.backgroundColor = '';
    document.documentElement.style.color = '';
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
