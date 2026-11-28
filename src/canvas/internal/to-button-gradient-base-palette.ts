import { add, clamp, multiply, subtract } from 'lodash-es';
import {
  OEN_BUTTON_GRADIENT_LIGHTNESS_LIFT,
  OEN_BUTTON_LIGHTNESS_CEILING,
  OEN_BUTTON_LIGHTNESS_FLOOR,
} from '../consts.ts';
import type { ButtonPalette } from '../types/button-palette.ts';

const toLiftedLightness = (lightness: number): number =>
  add(
    lightness,
    multiply(
      OEN_BUTTON_GRADIENT_LIGHTNESS_LIFT,
      subtract(OEN_BUTTON_LIGHTNESS_CEILING, lightness),
    ),
  );

export const toButtonGradientBasePalette = ({
  hue,
  saturation,
  lightness,
}: ButtonPalette): ButtonPalette => ({
  hue,
  saturation,
  lightness: clamp(
    toLiftedLightness(lightness),
    OEN_BUTTON_LIGHTNESS_FLOOR,
    OEN_BUTTON_LIGHTNESS_CEILING,
  ),
});
