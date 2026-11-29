import { describe, expect, it } from 'vitest';
import {
  OEN_BUTTON_CANVAS_MAX_PIXEL_RATIO,
  OEN_BUTTON_CANVAS_MIN_PIXEL_RATIO,
} from '../consts.ts';
import { readButtonCanvasScale } from './read-button-canvas-scale.ts';

const toCanvas = (width: number, clientWidth: number): HTMLCanvasElement =>
  ({ width, clientWidth }) as unknown as HTMLCanvasElement;

describe('readButtonCanvasScale', () => {
  it('should return the device pixel ratio of the canvas when the canvas is twice its client width', () => {
    expect(readButtonCanvasScale(toCanvas(172, 86))).toBe(2);
  });

  it('should return one when the canvas matches its client width', () => {
    expect(readButtonCanvasScale(toCanvas(86, 86))).toBe(1);
  });

  it('should return the smallest ratio when the canvas has no client width', () => {
    expect(readButtonCanvasScale(toCanvas(172, 0))).toBe(
      OEN_BUTTON_CANVAS_MIN_PIXEL_RATIO,
    );
  });

  it('should return the smallest ratio when the canvas is narrower than its client width', () => {
    expect(readButtonCanvasScale(toCanvas(43, 86))).toBe(
      OEN_BUTTON_CANVAS_MIN_PIXEL_RATIO,
    );
  });

  it('should return the largest ratio when the canvas is four times its client width', () => {
    expect(readButtonCanvasScale(toCanvas(344, 86))).toBe(
      OEN_BUTTON_CANVAS_MAX_PIXEL_RATIO,
    );
  });
});
