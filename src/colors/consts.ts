import { map } from 'lodash-es';
import { toRgbHex } from './to-rgb-hex.ts';
import type { ThemeColor } from './types/theme-color.ts';
import type { ThemeHslColor } from './types/theme-hsl-color.ts';

const SATURATION = 100;
const LIGHTNESS = 50;

const OEN_THEME_HSL_COLORS: readonly ThemeHslColor[] = Object.freeze([
  {
    name: 'primary',
    hsl: {
      hueInDegrees: 160,
      saturationInPercent: SATURATION,
      lightnessInPercent: LIGHTNESS,
    },
  },
  {
    name: 'link',
    hsl: {
      hueInDegrees: 320,
      saturationInPercent: SATURATION,
      lightnessInPercent: LIGHTNESS,
    },
  },
  {
    name: 'info',
    hsl: {
      hueInDegrees: 190,
      saturationInPercent: SATURATION,
      lightnessInPercent: LIGHTNESS,
    },
  },
  {
    name: 'success',
    hsl: {
      hueInDegrees: 120,
      saturationInPercent: SATURATION,
      lightnessInPercent: LIGHTNESS,
    },
  },
  {
    name: 'warning',
    hsl: {
      hueInDegrees: 20,
      saturationInPercent: SATURATION,
      lightnessInPercent: LIGHTNESS,
    },
  },
  {
    name: 'danger',
    hsl: {
      hueInDegrees: 0,
      saturationInPercent: SATURATION,
      lightnessInPercent: LIGHTNESS,
    },
  },
]);

export const OEN_THEME_COLORS: readonly ThemeColor[] = Object.freeze(
  map(OEN_THEME_HSL_COLORS, ({ name, hsl }) => ({
    name,
    hex: toRgbHex(hsl),
  })),
);
