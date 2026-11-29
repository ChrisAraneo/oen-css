import { pipe } from 'remeda';
import {
  OEN_BUTTON_GRADIENT_FULL_ALPHA,
  OEN_BUTTON_SHADOW_NO_OFFSET,
} from '../consts.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import type { ButtonShadowCast } from '../types/button-shadow-cast.ts';
import type { ButtonShadowLayer } from '../types/button-shadow-layer.ts';
import { formatButtonGradientColor } from './format-button-gradient-color.ts';
import { toButtonShadowAlpha } from './to-button-shadow-alpha.ts';
import { toButtonShadowLayer } from './to-button-shadow-layer.ts';
import { toButtonShadowPalette } from './to-button-shadow-palette.ts';

export const toButtonShadowCast = (
  layer: ButtonShadowLayer,
  palette: ButtonPalette,
  scale: number,
  press: number,
): ButtonShadowCast =>
  pipe(toButtonShadowLayer(layer, scale), (scaled) => ({
    offsetLeft: OEN_BUTTON_SHADOW_NO_OFFSET,
    offsetTop: scaled.offsetTop,
    blur: scaled.blur,
    color: formatButtonGradientColor(
      toButtonShadowPalette(palette),
      OEN_BUTTON_GRADIENT_FULL_ALPHA,
    ),
    alpha: toButtonShadowAlpha(layer, press),
  }));
