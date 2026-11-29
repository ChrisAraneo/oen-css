import { multiply } from 'lodash-es';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import type { ButtonShadowCorner } from '../types/button-shadow-corner.ts';

export const toButtonShadowCorner = (
  { width, height }: ButtonCanvasSize,
  { cornerLeft, cornerTop, endLeft, endTop }: ButtonShadowCorner,
): ButtonShadowCorner => ({
  cornerLeft: multiply(cornerLeft, width),
  cornerTop: multiply(cornerTop, height),
  endLeft: multiply(endLeft, width),
  endTop: multiply(endTop, height),
});
