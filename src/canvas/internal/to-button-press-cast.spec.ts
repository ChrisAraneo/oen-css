import { describe, expect, it } from 'vitest';
import {
  OEN_BUTTON_PRESS_FULL_PROGRESS,
  OEN_BUTTON_PRESS_NO_PROGRESS,
} from '../consts.ts';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import type { ButtonPressBand } from '../types/button-press-band.ts';
import { toButtonPressCast } from './to-button-press-cast.ts';

const SIZE: ButtonCanvasSize = { width: 172, height: 80 };

const PALETTE: ButtonPalette = { hue: 141, saturation: 53, lightness: 53 };

const TOP: ButtonPressBand = {
  side: 'top',
  depth: 0.3,
  lightnessShift: -0.76,
  alpha: 0.6,
};

const BOTTOM: ButtonPressBand = {
  side: 'bottom',
  depth: 0.16,
  lightnessShift: 0.68,
  alpha: 0.72,
};

const LEFT: ButtonPressBand = {
  side: 'left',
  depth: 0.3,
  lightnessShift: -0.65,
  alpha: 0.36,
};

const RIGHT: ButtonPressBand = {
  side: 'right',
  depth: 0.3,
  lightnessShift: -0.65,
  alpha: 0.36,
};

const toCast = (band: ButtonPressBand) =>
  toButtonPressCast(band, PALETTE, SIZE, OEN_BUTTON_PRESS_FULL_PROGRESS);

describe('toButtonPressCast', () => {
  it('should return a cast that runs down the canvas when the band is on the top', () => {
    expect(toCast(TOP).offsetTop).toBeCloseTo(8.4);
  });

  it('should return no sideways offset when the band is on the top', () => {
    expect(toCast(TOP).offsetLeft).toBe(0);
  });

  it('should return a cast that runs up the canvas when the band is on the bottom', () => {
    expect(toCast(BOTTOM).offsetTop).toBeCloseTo(-4.48);
  });

  it('should return a cast that runs right across the canvas when the band is on the left', () => {
    expect(toCast(LEFT).offsetLeft).toBeCloseTo(8.4);
  });

  it('should return a cast that runs left across the canvas when the band is on the right', () => {
    expect(toCast(RIGHT).offsetLeft).toBeCloseTo(-8.4);
  });

  it('should return no downward offset when the band is on the left', () => {
    expect(toCast(LEFT).offsetTop).toBe(0);
  });

  it('should return a blur measured from the shorter side when called with a band', () => {
    expect(toCast(TOP).blur).toBeCloseTo(14.4);
  });

  it('should return the shifted color of the band when called with a band', () => {
    expect(toCast(TOP).color).toBe('hsla(141, 53%, 12.719999999999999%, 1)');
  });

  it('should return the whole band alpha when the press is complete', () => {
    expect(toCast(TOP).alpha).toBe(TOP.alpha);
  });

  it('should return no alpha when the press has not started', () => {
    expect(
      toButtonPressCast(TOP, PALETTE, SIZE, OEN_BUTTON_PRESS_NO_PROGRESS).alpha,
    ).toBe(0);
  });

  it('should return the same reach on a wide canvas as on a square one when the shorter side is the same', () => {
    expect(
      toButtonPressCast(
        TOP,
        PALETTE,
        { width: 400, height: 80 },
        OEN_BUTTON_PRESS_FULL_PROGRESS,
      ).blur,
    ).toBe(toCast(TOP).blur);
  });
});
