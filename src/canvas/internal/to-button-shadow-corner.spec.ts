import { describe, expect, it } from 'vitest';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import type { ButtonShadowCorner } from '../types/button-shadow-corner.ts';
import { toButtonShadowCorner } from './to-button-shadow-corner.ts';

const SIZE: ButtonCanvasSize = { width: 172, height: 80 };

const TOP_RIGHT: ButtonShadowCorner = {
  cornerLeft: 1,
  cornerTop: 0,
  endLeft: 1,
  endTop: 1,
};

const BOTTOM_LEFT: ButtonShadowCorner = {
  cornerLeft: 0,
  cornerTop: 1,
  endLeft: 0,
  endTop: 0,
};

describe('toButtonShadowCorner', () => {
  it('should return the right edge when the corner sits at the full width', () => {
    expect(toButtonShadowCorner(SIZE, TOP_RIGHT).cornerLeft).toBe(SIZE.width);
  });

  it('should return the top edge when the corner sits at no height', () => {
    expect(toButtonShadowCorner(SIZE, TOP_RIGHT).cornerTop).toBe(0);
  });

  it('should return the bottom edge when the point sits at the full height', () => {
    expect(toButtonShadowCorner(SIZE, TOP_RIGHT).endTop).toBe(SIZE.height);
  });

  it('should return the left edge when the corner sits at no width', () => {
    expect(toButtonShadowCorner(SIZE, BOTTOM_LEFT).cornerLeft).toBe(0);
  });

  it('should return every point of the corner in pixels when called with a size', () => {
    expect(toButtonShadowCorner(SIZE, BOTTOM_LEFT)).toEqual({
      cornerLeft: 0,
      cornerTop: 80,
      endLeft: 0,
      endTop: 0,
    });
  });

  it('should return a corner at the origin when the canvas has no pixels', () => {
    expect(toButtonShadowCorner({ width: 0, height: 0 }, TOP_RIGHT)).toEqual({
      cornerLeft: 0,
      cornerTop: 0,
      endLeft: 0,
      endTop: 0,
    });
  });
});
