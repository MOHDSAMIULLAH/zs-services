/**
 * The ZS mark: both letters drawn as one unbroken line, like a single pipe run.
 * `src/app/icon.svg` holds the same path, because an icon file cannot import code.
 */
export const BRAND_MARK = {
  viewBox: "0 0 48 48",
  path: "M6 12.5H19L8.5 35.5H36a4.5 4.5 0 0 0 4.5-4.5V28.5a4.5 4.5 0 0 0-4.5-4.5H32.5a4.5 4.5 0 0 1-4.5-4.5V17a4.5 4.5 0 0 1 4.5-4.5H42.5",
  strokeWidth: 5.5,
  miterLimit: 10,
} as const;
