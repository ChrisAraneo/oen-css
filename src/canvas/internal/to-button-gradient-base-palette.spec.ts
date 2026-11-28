import { describe, expect, it } from 'vitest';
import {
  OEN_BUTTON_GRADIENT_LIGHTNESS_LIFT,
  OEN_BUTTON_LIGHTNESS_CEILING,
} from '../consts.ts';
import { toButtonGradientBasePalette } from './to-button-gradient-base-palette.ts';

const PALETTE = { hue: 210, saturation: 71, lightness: 50 };

const BLACK_PALETTE = { hue: 0, saturation: 0, lightness: 0 };

const WHITE_PALETTE = { hue: 0, saturation: 0, lightness: 100 };

const LIFTED_LIGHTNESS = 56.25;

describe('toButtonGradientBasePalette', () => {
  it('should return the lightness lifted toward white when the button has room to lift', () => {
    expect(toButtonGradientBasePalette(PALETTE).lightness).toBe(
      LIFTED_LIGHTNESS,
    );
  });

  it('should return a lighter lightness than the button when the button has room to lift', () => {
    expect(toButtonGradientBasePalette(PALETTE).lightness).toBeGreaterThan(
      PALETTE.lightness,
    );
  });

  it('should return the whole lift when the button is black', () => {
    expect(toButtonGradientBasePalette(BLACK_PALETTE).lightness).toBe(
      OEN_BUTTON_GRADIENT_LIGHTNESS_LIFT * OEN_BUTTON_LIGHTNESS_CEILING,
    );
  });

  it('should return the ceiling when the button is already white', () => {
    expect(toButtonGradientBasePalette(WHITE_PALETTE).lightness).toBe(
      OEN_BUTTON_LIGHTNESS_CEILING,
    );
  });

  it('should return the given hue when the palette is lifted', () => {
    expect(toButtonGradientBasePalette(PALETTE).hue).toBe(PALETTE.hue);
  });

  it('should return the given saturation when the palette is lifted', () => {
    expect(toButtonGradientBasePalette(PALETTE).saturation).toBe(
      PALETTE.saturation,
    );
  });
});
