import { describe, expect, it } from 'vitest';
import { OEN_BUTTON_GRADIENT_SHIFT } from '../consts.ts';
import { toButtonGradientTintPalette } from './to-button-gradient-tint-palette.ts';

const PALETTE = { hue: 210, saturation: 71, lightness: 50 };

const DARK_PALETTE = { hue: 210, saturation: 71, lightness: 10 };

const WHITE_PALETTE = { hue: 210, saturation: 71, lightness: 100 };

const LIFTED_LIGHTNESS = 56.25;

const LIGHTER_STOP = { direction: 'lighter', limit: 93 } as const;

const DARKER_STOP = { direction: 'darker', limit: 40 } as const;

describe('toButtonGradientTintPalette', () => {
  it('should return the lifted lightness shifted up when the stop runs lighter', () => {
    expect(toButtonGradientTintPalette(PALETTE, LIGHTER_STOP)).toEqual({
      hue: PALETTE.hue,
      saturation: PALETTE.saturation,
      lightness: LIFTED_LIGHTNESS + OEN_BUTTON_GRADIENT_SHIFT,
    });
  });

  it('should return the lifted lightness shifted down when the stop runs darker', () => {
    expect(toButtonGradientTintPalette(PALETTE, DARKER_STOP)).toEqual({
      hue: PALETTE.hue,
      saturation: PALETTE.saturation,
      lightness: LIFTED_LIGHTNESS - OEN_BUTTON_GRADIENT_SHIFT,
    });
  });

  it('should return the limit when the lighter shift would pass it', () => {
    expect(
      toButtonGradientTintPalette(WHITE_PALETTE, LIGHTER_STOP).lightness,
    ).toBe(LIGHTER_STOP.limit);
  });

  it('should return the limit when the darker shift would pass it', () => {
    expect(
      toButtonGradientTintPalette(DARK_PALETTE, DARKER_STOP).lightness,
    ).toBe(DARKER_STOP.limit);
  });

  it('should return the given hue and saturation when the stop is applied', () => {
    expect(toButtonGradientTintPalette(PALETTE, LIGHTER_STOP)).toMatchObject({
      hue: PALETTE.hue,
      saturation: PALETTE.saturation,
    });
  });
});
