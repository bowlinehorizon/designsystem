import { darkColors, darkShadows, lightColors, lightShadows, radii, spacing, typography } from '../tokens';
import { Theme } from './types';

export const lightTheme: Theme = {
  colors: lightColors,
  spacing,
  radii,
  typography,
  shadows: lightShadows,
};

export const darkTheme: Theme = {
  colors: darkColors,
  spacing,
  radii,
  typography,
  shadows: darkShadows,
};
