import { darkColors, lightColors } from './colors';

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  const [red, green, blue] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4),
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground: string, background: string): number {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

describe.each([
  ['light', lightColors],
  ['dark', darkColors],
])('%s color contrast', (_name, colors) => {
  it.each([
    ['primary text', colors.textPrimary, colors.background],
    ['primary text on surface', colors.textPrimary, colors.surface],
    ['primary text on muted surface', colors.textPrimary, colors.surfaceMuted],
    ['secondary text', colors.textSecondary, colors.background],
    ['secondary text on muted surface', colors.textSecondary, colors.surfaceMuted],
    ['muted text', colors.textMuted, colors.background],
    ['muted text on surface', colors.textMuted, colors.surface],
    ['muted text on muted surface', colors.textMuted, colors.surfaceMuted],
    ['primary action', colors.onPrimary, colors.primary],
    ['pressed primary action', colors.onPrimary, colors.primaryPressed],
    ['success action', colors.onSuccess, colors.success],
    ['warning action', colors.onWarning, colors.warning],
    ['error action', colors.onError, colors.error],
    ['info action', colors.onInfo, colors.info],
    ['primary soft badge', colors.onPrimarySoft, colors.primarySoft],
    ['success soft badge', colors.onSuccessSoft, colors.successSoft],
    ['warning soft badge', colors.onWarningSoft, colors.warningSoft],
    ['error soft badge', colors.onErrorSoft, colors.errorSoft],
    ['info soft badge', colors.onInfoSoft, colors.infoSoft],
    ['ghost action on background', colors.primaryPressed, colors.background],
    ['ghost action on surface', colors.primaryPressed, colors.surface],
    ['ghost action on muted surface', colors.primaryPressed, colors.surfaceMuted],
    ['error message on background', colors.onErrorSoft, colors.background],
    ['error message on surface', colors.onErrorSoft, colors.surface],
  ])('%s meets WCAG AA for normal text', (_label, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ['input border on background', colors.borderStrong, colors.background],
    ['input border on surface', colors.borderStrong, colors.surface],
    ['input border on elevated surface', colors.borderStrong, colors.surfaceElevated],
    ['input border on muted surface', colors.borderStrong, colors.surfaceMuted],
    ['focused input border', colors.primary, colors.surface],
    ['error input border', colors.error, colors.surface],
    ['inactive switch thumb', colors.surfaceElevated, colors.borderStrong],
    ['active switch thumb', colors.surfaceElevated, colors.primary],
    ['online status', colors.success, colors.surface],
    ['away status', colors.onWarningSoft, colors.surface],
    ['busy status', colors.error, colors.surface],
    ['offline status', colors.textMuted, colors.surface],
  ])('%s meets WCAG AA for UI components', (_label, foreground, background) => {
    expect(contrast(foreground, background)).toBeGreaterThanOrEqual(3);
  });
});
