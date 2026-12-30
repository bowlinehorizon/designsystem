import { TextStyle } from 'react-native';

/**
 * Plattform-spezifischer Reset fuer das TextInput-Element.
 * Native: kein Reset noetig – TextInput hat keine Browser-Default-Styles.
 * Web: siehe inputReset.web.ts (wird von Bundlern mit Plattform-Aufloesung
 * anstelle dieser Datei geladen).
 */
export const inputResetStyle: TextStyle | undefined = undefined;
