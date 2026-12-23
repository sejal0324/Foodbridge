/**
 * Chart parameters. Colours are theme tokens (styles/index.css), so charts
 * follow the light and dark theme. Assign slots in this fixed order; never
 * cycle or generate extra hues.
 */
export const SERIES_COLOURS = ['var(--color-chart-1)', 'var(--color-chart-2)', 'var(--color-chart-3)'] as const;

export const CHART = {
  grid: 'var(--color-line)',
  axis: 'var(--color-muted)',
  axisLine: 'var(--color-line-strong)',
  surface: 'var(--color-surface)',
  cursor: 'var(--color-wash)',
  fontSize: 12,
  barMaxSize: 24,
} as const;

/** Forecast chart: recorded history vs model estimate (slots 1 and 2). */
export const FORECAST_COLOURS = { actual: SERIES_COLOURS[0], predicted: SERIES_COLOURS[1] } as const;
