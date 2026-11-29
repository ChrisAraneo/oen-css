import { add, multiply, subtract } from 'lodash-es';
import { pipe } from 'remeda';
import {
  OEN_BUTTON_CANVAS_ORIGIN,
  OEN_BUTTON_SHADOW_FRAME_SIDES,
} from '../consts.ts';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import type { ButtonShadowCast } from '../types/button-shadow-cast.ts';
import type { ButtonShadowFrame } from '../types/button-shadow-frame.ts';

const toMargin = ({ offsetLeft, offsetTop, blur }: ButtonShadowCast): number =>
  add(blur, Math.max(Math.abs(offsetLeft), Math.abs(offsetTop)));

const toSpan = (length: number, margin: number): number =>
  add(length, multiply(margin, OEN_BUTTON_SHADOW_FRAME_SIDES));

export const toButtonShadowFrame = (
  { width, height }: ButtonCanvasSize,
  cast: ButtonShadowCast,
): ButtonShadowFrame =>
  pipe(toMargin(cast), (margin) => ({
    left: subtract(OEN_BUTTON_CANVAS_ORIGIN, margin),
    top: subtract(OEN_BUTTON_CANVAS_ORIGIN, margin),
    width: toSpan(width, margin),
    height: toSpan(height, margin),
  }));
