import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import type { ButtonShadowShape } from '../types/button-shadow-shape.ts';
import { toButtonShadowRadius } from './to-button-shadow-radius.ts';

export const toButtonShadowShape = (
  size: ButtonCanvasSize,
  radius: number,
  scale: number,
): ButtonShadowShape => ({
  width: size.width,
  height: size.height,
  radius: toButtonShadowRadius(radius, size, scale),
});
