import { describe, expect, it } from 'vitest';
import type { ButtonShadowLayer } from '../types/button-shadow-layer.ts';
import { toButtonShadowLayer } from './to-button-shadow-layer.ts';

const SCALE = 2;

const LAYER: ButtonShadowLayer = { offsetTop: 8, blur: 24, alpha: 0.06 };

const HALO: ButtonShadowLayer = { offsetTop: 0, blur: 8, alpha: 0.08 };

describe('toButtonShadowLayer', () => {
  it('should return the offset in device pixels when called with a scale', () => {
    expect(toButtonShadowLayer(LAYER, SCALE).offsetTop).toBe(16);
  });

  it('should return the blur in device pixels when called with a scale', () => {
    expect(toButtonShadowLayer(LAYER, SCALE).blur).toBe(48);
  });

  it('should return the alpha of the layer when called with a scale', () => {
    expect(toButtonShadowLayer(LAYER, SCALE).alpha).toBe(LAYER.alpha);
  });

  it('should return the same lengths when the scale is one', () => {
    expect(toButtonShadowLayer(LAYER, 1)).toEqual(LAYER);
  });

  it('should return no offset when the layer has no offset', () => {
    expect(toButtonShadowLayer(HALO, SCALE).offsetTop).toBe(0);
  });
});
