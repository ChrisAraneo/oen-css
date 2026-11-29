import { describe, expect, it } from 'vitest';
import {
  OEN_BUTTON_PRESS_FULL_PROGRESS,
  OEN_BUTTON_PRESS_NO_PROGRESS,
} from '../consts.ts';
import type { ButtonShadowLayer } from '../types/button-shadow-layer.ts';
import { toButtonShadowAlpha } from './to-button-shadow-alpha.ts';

const LAYER_ALPHA = 0.08;

const HALF = 0.5;

const LAYER: ButtonShadowLayer = {
  offsetTop: 2,
  blur: 10,
  alpha: LAYER_ALPHA,
};

describe('toButtonShadowAlpha', () => {
  it('should return the whole layer alpha when the press is complete', () => {
    expect(toButtonShadowAlpha(LAYER, OEN_BUTTON_PRESS_FULL_PROGRESS)).toBe(
      LAYER_ALPHA,
    );
  });

  it('should return no alpha when the press has not started', () => {
    expect(toButtonShadowAlpha(LAYER, OEN_BUTTON_PRESS_NO_PROGRESS)).toBe(
      OEN_BUTTON_PRESS_NO_PROGRESS,
    );
  });

  it('should return three quarters of the layer alpha when the press is half way', () => {
    expect(toButtonShadowAlpha(LAYER, HALF)).toBeCloseTo(LAYER_ALPHA * 0.75);
  });

  it('should return a rising alpha when the press grows', () => {
    expect(toButtonShadowAlpha(LAYER, 0.8)).toBeGreaterThan(
      toButtonShadowAlpha(LAYER, 0.2),
    );
  });
});
