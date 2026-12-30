import { ViewStyle } from 'react-native';
import { darkColors, lightColors } from './colors';

export type Shadow = Pick<ViewStyle, 'shadowColor' | 'shadowOffset' | 'shadowOpacity' | 'shadowRadius' | 'elevation'>;

const createShadows = (color: string, opacity: number) => ({
  none: {
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  } as Shadow,
  sm: {
    shadowColor: color,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: opacity * 0.6,
    shadowRadius: 6,
    elevation: 2,
  } as Shadow,
  md: {
    shadowColor: color,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: opacity,
    shadowRadius: 24,
    elevation: 6,
  } as Shadow,
  lg: {
    shadowColor: color,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: opacity * 1.2,
    shadowRadius: 40,
    elevation: 12,
  } as Shadow,
});

export const lightShadows = createShadows(lightColors.shadow, 0.06);
export const darkShadows = createShadows(darkColors.shadow, 0.32);

export type Shadows = { [Key in keyof typeof lightShadows]: Shadow };
