import { map } from 'lodash-es';
import { toRgbHex } from './to-rgb-hex.ts';
import type { ThemeColor } from './types/theme-color.ts';
import type { ThemeHslColor } from './types/theme-hsl-color.ts';

const OEN_THEME_HSL_COLORS: readonly ThemeHslColor[] = Object.freeze([
  {
    name: 'primary',
    hsl: {
      hueInDegrees: 159.8,
      saturationInPercent: 78,
      lightnessInPercent: 53.7,
    },
  },
  {
    name: 'link',
    hsl: {
      hueInDegrees: 321.6,
      saturationInPercent: 72.3,
      lightnessInPercent: 63.1,
    },
  },
  {
    name: 'info',
    hsl: {
      hueInDegrees: 190.9,
      saturationInPercent: 75.7,
      lightnessInPercent: 53.1,
    },
  },
  {
    name: 'success',
    hsl: {
      hueInDegrees: 120,
      saturationInPercent: 78,
      lightnessInPercent: 53.7,
    },
  },
  {
    name: 'warning',
    hsl: {
      hueInDegrees: 17,
      saturationInPercent: 78,
      lightnessInPercent: 53.7,
    },
  },
  {
    name: 'danger',
    hsl: {
      hueInDegrees: 0,
      saturationInPercent: 70.1,
      lightnessInPercent: 62,
    },
  },
]);

export const OEN_THEME_COLORS: readonly ThemeColor[] = Object.freeze(
  map(OEN_THEME_HSL_COLORS, ({ name, hsl }) => ({
    name,
    hex: toRgbHex(hsl),
  })),
);
