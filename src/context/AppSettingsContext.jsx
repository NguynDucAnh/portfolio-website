import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { createAppTheme } from '../theme/createAppTheme';
import { SITE_CONFIG } from '../data/portfolioData';

const STORAGE_THEME_KEY = 'da_portfolio_theme';
const STORAGE_LANG_KEY = 'da_portfolio_lang';

const AppSettingsContext = createContext(null);

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access errors in private browsing
  }
  return SITE_CONFIG.defaultTheme;
}

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {
    // Ignore storage access errors
  }
  return SITE_CONFIG.defaultLang;
}

export function AppSettingsProvider({ children }) {
  const [mode, setMode] = useState(getInitialTheme);
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, mode);
    } catch {
      // Ignore
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'dark' ? '#05070C' : '#FAFAFC');
    }
  }, [mode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore
    }
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Nguyen Duc Anh — Frontend Developer Portfolio'
        : 'Nguyễn Đức Anh — Portfolio Frontend Developer';
  }, [lang]);

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const value = useMemo(
    () => ({
      mode,
      lang,
      toggleTheme: () => setMode((prev) => (prev === 'dark' ? 'light' : 'dark')),
      toggleLang: () => setLang((prev) => (prev === 'en' ? 'vi' : 'en')),
      setLang,
      t: (entry) => {
        if (entry == null) return '';
        if (typeof entry === 'string') return entry;
        return entry[lang] ?? entry.en ?? '';
      },
    }),
    [mode, lang],
  );

  return (
    <AppSettingsContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppSettingsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppSettings() {
  const ctx = useContext(AppSettingsContext);
  if (!ctx) {
    throw new Error('useAppSettings must be used within AppSettingsProvider');
  }
  return ctx;
}
