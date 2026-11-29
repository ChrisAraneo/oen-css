import { multiply } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import {
  OEN_BUTTON_GRADIENT_FULL_ALPHA,
  OEN_BUTTON_PRESS_CAST_BLUR,
  OEN_BUTTON_PRESS_CAST_OFFSET,
  OEN_BUTTON_SHADOW_NO_OFFSET,
} from '../consts.ts';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import type { ButtonPressBand } from '../types/button-press-band.ts';
import type { ButtonShadowCast } from '../types/button-shadow-cast.ts';
import { formatButtonGradientColor } from './format-button-gradient-color.ts';
import { toButtonPressAlpha } from './to-button-press-alpha.ts';
import { toButtonPressPalette } from './to-button-press-palette.ts';

const toReach = (
  { width, height }: ButtonCanvasSize,
  { depth }: ButtonPressBand,
): number => multiply(Math.min(width, height), depth);

const toOffset = (reach: number): number =>
  multiply(reach, OEN_BUTTON_PRESS_CAST_OFFSET);

const toOffsetLeft = (reach: number, { side }: ButtonPressBand): number =>
  match(side)
    .with('left', () => toOffset(reach))
    .with('right', () => multiply(toOffset(reach), -1))
    .otherwise(() => OEN_BUTTON_SHADOW_NO_OFFSET);

const toOffsetTop = (reach: number, { side }: ButtonPressBand): number =>
  match(side)
    .with('top', () => toOffset(reach))
    .with('bottom', () => multiply(toOffset(reach), -1))
    .otherwise(() => OEN_BUTTON_SHADOW_NO_OFFSET);

export const toButtonPressCast = (
  band: ButtonPressBand,
  palette: ButtonPalette,
  size: ButtonCanvasSize,
  press: number,
): ButtonShadowCast =>
  pipe(toReach(size, band), (reach) => ({
    offsetLeft: toOffsetLeft(reach, band),
    offsetTop: toOffsetTop(reach, band),
    blur: multiply(reach, OEN_BUTTON_PRESS_CAST_BLUR),
    color: formatButtonGradientColor(
      toButtonPressPalette(palette, band),
      OEN_BUTTON_GRADIENT_FULL_ALPHA,
    ),
    alpha: toButtonPressAlpha(band, press),
  }));
