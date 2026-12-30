import { Platform, TextStyle } from 'react-native';

const fontFamily = Platform.select({
  web: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  default: undefined,
});

export type TypeStyle = Pick<TextStyle, 'fontFamily' | 'fontSize' | 'lineHeight' | 'fontWeight' | 'letterSpacing'>;

const style = (
  fontSize: number,
  lineHeight: number,
  fontWeight: TextStyle['fontWeight'],
  letterSpacing = 0,
): TypeStyle => ({ fontFamily, fontSize, lineHeight, fontWeight, letterSpacing });

export const typography = {
  display: style(34, 40, '700', -0.8),
  title: style(24, 32, '600', -0.4),
  heading: style(20, 28, '600', -0.2),
  body: style(16, 26, '400'),
  bodyStrong: style(16, 26, '600'),
  label: style(14, 20, '600'),
  caption: style(13, 18, '500'),
  button: style(16, 20, '600', -0.1),
} as const;

export type Typography = { [Key in keyof typeof typography]: TypeStyle };
