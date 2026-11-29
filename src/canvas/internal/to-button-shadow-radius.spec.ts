import { describe, expect, it } from 'vitest';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import { toButtonShadowRadius } from './to-button-shadow-radius.ts';

const SIZE: ButtonCanvasSize = { width: 172, height: 80 };

const SCALE = 2;

describe('toButtonShadowRadius', () => {
  it('should return the radius in device pixels when the canvas is drawn at twice the scale', () => {
    expect(toButtonShadowRadius(20, SIZE, SCALE)).toBe(40);
  });

  it('should return the radius itself when the scale is one', () => {
    expect(toButtonShadowRadius(20, SIZE, 1)).toBe(20);
  });

  it('should return half the shorter side when the radius is larger than the canvas', () => {
    expect(toButtonShadowRadius(9999, SIZE, SCALE)).toBe(40);
  });

  it('should return half the height when the canvas is wider than it is tall', () => {
    expect(toButtonShadowRadius(60, SIZE, 1)).toBe(40);
  });

  it('should return half the width when the canvas is taller than it is wide', () => {
    expect(toButtonShadowRadius(60, { width: 48, height: 200 }, 1)).toBe(24);
  });

  it('should return no radius when the button has square corners', () => {
    expect(toButtonShadowRadius(0, SIZE, SCALE)).toBe(0);
  });

  it('should return no radius when the canvas has no pixels', () => {
    expect(toButtonShadowRadius(20, { width: 0, height: 0 }, SCALE)).toBe(0);
  });
});
