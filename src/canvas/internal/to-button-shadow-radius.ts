import { clamp, divide, multiply } from 'lodash-es';
import { pipe } from 'remeda';
import { OEN_BUTTON_SHADOW_NO_RADIUS } from '../consts.ts';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';

const PILL_DIVISOR = 2;

const toPillRadius = ({ width, height }: ButtonCanvasSize): number =>
  divide(Math.min(width, height), PILL_DIVISOR);

export const toButtonShadowRadius = (
  radius: number,
  size: ButtonCanvasSize,
  scale: number,
): number =>
  pipe(multiply(radius, scale), (scaled) =>
    clamp(scaled, OEN_BUTTON_SHADOW_NO_RADIUS, toPillRadius(size)),
  );
