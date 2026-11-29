import { describe, expect, it } from 'vitest';
import {
  OEN_BUTTON_PRESS_FULL_PROGRESS,
  OEN_BUTTON_PRESS_NO_PROGRESS,
} from '../consts.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import type { ButtonShadowLayer } from '../types/button-shadow-layer.ts';
import { toButtonShadowCast } from './to-button-shadow-cast.ts';

const PALETTE: ButtonPalette = { hue: 141, saturation: 53, lightness: 53 };

const LAYER: ButtonShadowLayer = { offsetTop: 8, blur: 24, alpha: 0.06 };

const SCALE = 2;

describe('toButtonShadowCast', () => {
  it('should return the offset in device pixels when called with a scale', () => {
    expect(
      toButtonShadowCast(LAYER, PALETTE, SCALE, OEN_BUTTON_PRESS_FULL_PROGRESS)
        .offsetTop,
    ).toBe(16);
  });

  it('should return the blur in device pixels when called with a scale', () => {
    expect(
      toButtonShadowCast(LAYER, PALETTE, SCALE, OEN_BUTTON_PRESS_FULL_PROGRESS)
        .blur,
    ).toBe(48);
  });

  it('should return no sideways offset when called with a layer', () => {
    expect(
      toButtonShadowCast(LAYER, PALETTE, SCALE, OEN_BUTTON_PRESS_FULL_PROGRESS)
        .offsetLeft,
    ).toBe(0);
  });

  it('should return the shadow color of the button when called with a palette', () => {
    expect(
      toButtonShadowCast(LAYER, PALETTE, SCALE, OEN_BUTTON_PRESS_FULL_PROGRESS)
        .color,
    ).toBe('hsla(141, 53%, 45%, 1)');
  });

  it('should return the whole layer alpha when the press is complete', () => {
    expect(
      toButtonShadowCast(LAYER, PALETTE, SCALE, OEN_BUTTON_PRESS_FULL_PROGRESS)
        .alpha,
    ).toBe(LAYER.alpha);
  });

  it('should return no alpha when the press has not started', () => {
    expect(
      toButtonShadowCast(LAYER, PALETTE, SCALE, OEN_BUTTON_PRESS_NO_PROGRESS)
        .alpha,
    ).toBe(0);
  });
});
