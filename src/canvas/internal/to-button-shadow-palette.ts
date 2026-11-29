import { OEN_BUTTON_SHADOW_LIGHTNESS } from '../consts.ts';
import type { ButtonPalette } from '../types/button-palette.ts';

export const toButtonShadowPalette = ({
  hue,
  saturation,
}: ButtonPalette): ButtonPalette => ({
  hue,
  saturation,
  lightness: OEN_BUTTON_SHADOW_LIGHTNESS,
});
