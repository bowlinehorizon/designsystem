import { TextStyle } from 'react-native';

/**
 * Web-Reset fuer das native <input>, das react-native-web aus TextInput rendert.
 * Ohne Reset ueberlagern Browser-Default-Styles (Rahmen, Hintergrund,
 * Fokus-Ring) das DS-Field – auf Native existiert dieses Problem nicht.
 *
 * Bewusst NUR Properties, die das DS am inneren TextInput nie selbst setzt:
 * Padding deckt styles.input bereits ab (ueberschreibt UA-Werte), und ein
 * zusaetzliches `padding`/`margin` hier wuerde mit DS-Shortforms wie
 * paddingVertical (RNW: logisches `padding-block`) in der CSS-Kaskade
 * kollidieren – deren Regel-Reihenfolge folgt nicht der Style-Array-Reihenfolge.
 *
 * Der Fokus bleibt ueber das DS-Field (Rahmenfarbe + Schatten) sichtbar.
 * outline*-Props fehlen in den React-Native-Typen, react-native-web
 * unterstuetzt sie jedoch (vgl. View-Typen in react-native-web).
 */
export const inputResetStyle = {
  borderWidth: 0,
  backgroundColor: 'transparent',
  outlineStyle: 'none',
  outlineWidth: 0,
} as unknown as TextStyle;
