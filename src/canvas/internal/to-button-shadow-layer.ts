import { multiply } from 'lodash-es';
import type { ButtonShadowLayer } from '../types/button-shadow-layer.ts';

export const toButtonShadowLayer = (
  { offsetTop, blur, alpha }: ButtonShadowLayer,
  scale: number,
): ButtonShadowLayer => ({
  offsetTop: multiply(offsetTop, scale),
  blur: multiply(blur, scale),
  alpha,
});
