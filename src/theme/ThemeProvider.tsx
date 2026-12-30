import React, { createContext, PropsWithChildren, useCallback, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { darkTheme, lightTheme } from './themes';
import { ResolvedThemeMode, Theme, ThemeContextValue, ThemeMode } from './types';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export interface ThemeProviderProps extends PropsWithChildren {
  defaultMode?: ThemeMode;
  lightTheme?: Theme;
  darkTheme?: Theme;
}

export function ThemeProvider({
  children,
  defaultMode = 'system',
  lightTheme: customLightTheme = lightTheme,
  darkTheme: customDarkTheme = darkTheme,
}: ThemeProviderProps) {
  const systemMode = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(defaultMode);
  const resolvedMode: ResolvedThemeMode = mode === 'system' ? (systemMode === 'dark' ? 'dark' : 'light') : mode;
  const theme = resolvedMode === 'dark' ? customDarkTheme : customLightTheme;

  const toggleMode = useCallback(() => {
    setMode((currentMode) => {
      const currentResolvedMode = currentMode === 'system' ? (systemMode === 'dark' ? 'dark' : 'light') : currentMode;
      return currentResolvedMode === 'dark' ? 'light' : 'dark';
    });
  }, [systemMode]);

  const value = useMemo(
    () => ({ theme, mode, resolvedMode, setMode, toggleMode }),
    [theme, mode, resolvedMode, toggleMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context.theme;
}

export function useThemeMode(): Omit<ThemeContextValue, 'theme'> {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeProvider');
  }
  const { theme: _theme, ...value } = context;
  return value;
}
