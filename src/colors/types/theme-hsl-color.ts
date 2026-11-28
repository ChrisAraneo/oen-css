import type { HslColor } from './hsl-color.ts';
import type { ThemeColorName } from './theme-color-name.ts';

export interface ThemeHslColor {
  readonly name: ThemeColorName;
  readonly hsl: HslColor;
}
