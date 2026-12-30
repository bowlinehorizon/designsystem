# Bowline Horizon Design System

Ein typ-sicheres, minimalistisch-modernes Designsystem für React-Native-Projekte. **Soft Minimal „Iris“** kombiniert ruhige Neutraltöne, Iris-Violett als Akzent, großzügige Radien, weiche Schatten und klare Typografie.

## Enthalten

- Design Tokens für Farben, Typografie, Abstände, Radien und Schatten
- Light Mode, Dark Mode und Systemeinstellung
- Vollständig typisierte Theme- und Toast-Provider
- React-Native-Komponenten ohne zusätzliche Runtime-Abhängigkeiten
- Accessibility-Zustände und Reduce-Motion-Unterstützung
- Storybook mit Light/Dark-Umschalter und interaktiven Beispielen
- Jest- und React-Native-Testing-Library-Tests

## Komponenten

| Kategorie | Komponenten |
| --- | --- |
| Actions | `Button` |
| Input | `Input`, `Checkbox`, `Switch` |
| Layout | `Card`, `Divider` |
| Data display | `Avatar`, `Badge`, `ProgressBar`, `Skeleton` |
| Feedback | `ToastProvider`, `useToast` |
| Overlays | `Modal`, `BottomSheet` |

## Installation

Das Package wird aus diesem Repository in eine React-Native-App eingebunden. Nach dem Veröffentlichen oder Bereitstellen über einen Package-Registry-Account:

```bash
npm install @bowlinehorizon/designsystem
```

Peer Dependencies:

```bash
npm install react react-native
```

## Schnellstart

```tsx
import React from 'react';
import { Button, ThemeProvider } from '@bowlinehorizon/designsystem';

export default function App() {
  return (
    <ThemeProvider defaultMode="system">
      <Button label="Continue" onPress={() => {}} />
    </ThemeProvider>
  );
}
```

`defaultMode` akzeptiert `light`, `dark` oder `system`. Mit `useThemeMode()` können Apps den Modus lesen, setzen oder umschalten:

```tsx
import { Button, useThemeMode } from '@bowlinehorizon/designsystem';

export function ThemeToggle() {
  const { resolvedMode, setMode, toggleMode } = useThemeMode();

  return (
    <>
      <Button label={`Current: ${resolvedMode}`} onPress={toggleMode} />
      <Button label="Use system setting" variant="ghost" onPress={() => setMode('system')} />
    </>
  );
}
```

## Komponenten verwenden

```tsx
import React, { useState } from 'react';
import { View } from 'react-native';
import {
  Badge,
  Button,
  Card,
  Input,
  Switch,
  useTheme,
} from '@bowlinehorizon/designsystem';

export function ProfileCard() {
  const theme = useTheme();
  const [enabled, setEnabled] = useState(true);

  return (
    <Card variant="elevated" padding="lg">
      <View style={{ gap: theme.spacing[4] }}>
        <Badge label="Available" variant="success" dot />
        <Input
          label="Display name"
          placeholder="Your name"
          helperText="Shown to other workspace members."
        />
        <Switch
          value={enabled}
          onValueChange={setEnabled}
          accessibilityLabel="Profile visibility"
        />
        <Button label="Save changes" fullWidth />
      </View>
    </Card>
  );
}
```

Alle stilbezogenen Werte kommen über `useTheme()` aus den Tokens. React-Native-Primitive wie `View` und `Text` importierst du weiterhin aus `react-native`.

## Toasts

Platziere `ToastProvider` innerhalb von `ThemeProvider` und möglichst nahe am App-Root:

```tsx
import { Button, ThemeProvider, ToastProvider, useToast } from '@bowlinehorizon/designsystem';

function SaveAction() {
  const { showToast } = useToast();

  return (
    <Button
      label="Save"
      onPress={() =>
        showToast({
          title: 'Changes saved',
          message: 'Your workspace is up to date.',
          variant: 'success',
          position: 'bottom',
          duration: 4000,
        })
      }
    />
  );
}

export function App() {
  return (
    <ThemeProvider defaultMode="system">
      <ToastProvider>
        <SaveAction />
      </ToastProvider>
    </ThemeProvider>
  );
}
```

Varianten: `default`, `success`, `warning`, `error` und `info`. Positionen: `top` und `bottom`.

## Eigene Themes

Übergib vollständige Theme-Objekte an `ThemeProvider`. Die exportierten Themes dienen als Ausgangspunkt:

```tsx
import type { PropsWithChildren } from 'react';
import { darkTheme, lightTheme, ThemeProvider } from '@bowlinehorizon/designsystem';

const brandLightTheme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    primary: '#6C5CE7',
    primaryPressed: '#5A4BD1',
    primarySoft: '#EFEDFF',
    onPrimarySoft: '#5A4BD1',
  },
};

export function Providers({ children }: PropsWithChildren) {
  return (
    <ThemeProvider lightTheme={brandLightTheme} darkTheme={darkTheme} defaultMode="system">
      {children}
    </ThemeProvider>
  );
}
```

Auf iOS und Android werden standardmäßig die Systemschriften SF Pro beziehungsweise Roboto verwendet. Im Web nutzt die Typografie Inter mit System-Fallback. Für eine native Inter-Nutzung muss die App die Font-Dateien selbst laden und `theme.typography` entsprechend überschreiben.

## Accessibility

- Interaktive Kontrollen besitzen native Accessibility-Rollen und Zustände.
- `Input` verwendet sein Label als zugänglichen Namen und kündigt Fehler über eine Live Region an.
- `ProgressBar` meldet einen normalisierten Wert zwischen 0 und 100.
- `Switch`, `BottomSheet`, `Toast` und `Skeleton` respektieren Reduce Motion.
- Farbpaare für primäre Aktionen und Feedback sind auf WCAG-AA-Kontraste ausgelegt. Eigene Theme-Änderungen müssen ebenfalls geprüft werden.

## Storybook

```bash
npm install
npm run storybook
```

Storybook läuft auf `http://localhost:6006`. Über die Toolbar lässt sich zwischen Light und Dark wechseln. Unter **Showcase/Dashboard** befindet sich eine zusammenhängende Anwendungsansicht.

```bash
npm run build-storybook
```

Der statische Build wird in `storybook-static/` erzeugt.

## Entwicklung

```bash
npm run typecheck
npm test
npm run test:coverage
npm run build
npm run build-storybook
```

## Projektstruktur

```text
src/
  components/   Wiederverwendbare UI-Komponenten und Tests
  hooks/        Reduce-Motion-Hook
  theme/        Theme-Provider, Themes und Typen
  tokens/       Farben, Typografie, Spacing, Radien und Schatten
stories/        Storybook-Dokumentation und Showcase
.storybook/     Storybook- und React-Native-Web-Konfiguration
```

## Lizenz

Noch keine Lizenz festgelegt. Vor einer öffentlichen Veröffentlichung muss das Projekt eine Lizenz erhalten.
