import { describe, expect, it } from 'vitest';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import { toButtonShadowShape } from './to-button-shadow-shape.ts';

const SIZE: ButtonCanvasSize = { width: 172, height: 80 };

const SCALE = 2;

describe('toButtonShadowShape', () => {
  it('should return the width of the canvas when called with a size', () => {
    expect(toButtonShadowShape(SIZE, 20, SCALE).width).toBe(SIZE.width);
  });

  it('should return the height of the canvas when called with a size', () => {
    expect(toButtonShadowShape(SIZE, 20, SCALE).height).toBe(SIZE.height);
  });

  it('should return the radius in device pixels when called with a scale', () => {
    expect(toButtonShadowShape(SIZE, 20, SCALE).radius).toBe(40);
  });

  it('should return a radius clamped to the pill when the button is rounded', () => {
    expect(toButtonShadowShape(SIZE, 9999, SCALE).radius).toBe(40);
  });

  it('should return no radius when the button has square corners', () => {
    expect(toButtonShadowShape(SIZE, 0, SCALE).radius).toBe(0);
  });
});
