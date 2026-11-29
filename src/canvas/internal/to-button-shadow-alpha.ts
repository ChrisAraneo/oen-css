import { multiply } from 'lodash-es';
import type { ButtonShadowLayer } from '../types/button-shadow-layer.ts';
import { toButtonPressStrength } from './to-button-press-strength.ts';

export const toButtonShadowAlpha = (
  { alpha }: ButtonShadowLayer,
  press: number,
): number => multiply(alpha, toButtonPressStrength(press));
