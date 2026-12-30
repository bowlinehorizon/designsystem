import { ColorScheme, Radii, Shadows, Spacing, Typography } from '../tokens';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedThemeMode = Exclude<ThemeMode, 'system'>;

export interface Theme {
  colors: ColorScheme;
  spacing: Spacing;
  radii: Radii;
  typography: Typography;
  shadows: Shadows;
}

export interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  resolvedMode: ResolvedThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}
