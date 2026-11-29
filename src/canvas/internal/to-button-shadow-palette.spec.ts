import { describe, expect, it } from 'vitest';
import { OEN_BUTTON_SHADOW_LIGHTNESS } from '../consts.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import { toButtonShadowPalette } from './to-button-shadow-palette.ts';

const PALETTE: ButtonPalette = { hue: 141, saturation: 53, lightness: 53 };

const DARK_PALETTE: ButtonPalette = { hue: 141, saturation: 53, lightness: 9 };

describe('toButtonShadowPalette', () => {
  it('should return the hue of the button when called with a palette', () => {
    expect(toButtonShadowPalette(PALETTE).hue).toBe(PALETTE.hue);
  });

  it('should return the saturation of the button when called with a palette', () => {
    expect(toButtonShadowPalette(PALETTE).saturation).toBe(PALETTE.saturation);
  });

  it('should return the shared shadow lightness when called with a palette', () => {
    expect(toButtonShadowPalette(PALETTE).lightness).toBe(
      OEN_BUTTON_SHADOW_LIGHTNESS,
    );
  });

  it('should return the shared shadow lightness when the button is dark', () => {
    expect(toButtonShadowPalette(DARK_PALETTE).lightness).toBe(
      OEN_BUTTON_SHADOW_LIGHTNESS,
    );
  });

  it('should return an achromatic palette when the button is achromatic', () => {
    expect(
      toButtonShadowPalette({ hue: 0, saturation: 0, lightness: 100 }),
    ).toEqual({
      hue: 0,
      saturation: 0,
      lightness: OEN_BUTTON_SHADOW_LIGHTNESS,
    });
  });
});
