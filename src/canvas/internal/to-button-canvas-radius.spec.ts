import { describe, expect, it } from 'vitest';
import { toButtonCanvasRadius } from './to-button-canvas-radius.ts';

const CLIENT_WIDTH = 86;

describe('toButtonCanvasRadius', () => {
  it('should return the radius in pixels when the computed radius is in pixels', () => {
    expect(toButtonCanvasRadius('20px', CLIENT_WIDTH)).toBe(20);
  });

  it('should return a fraction of a pixel when the computed radius is a fraction', () => {
    expect(toButtonCanvasRadius('2.5px', CLIENT_WIDTH)).toBe(2.5);
  });

  it('should return the pill radius of Bulma when the computed radius is the rounded one', () => {
    expect(toButtonCanvasRadius('9999px', CLIENT_WIDTH)).toBe(9999);
  });

  it('should return the client width when the computed radius is a percentage', () => {
    expect(toButtonCanvasRadius('50%', CLIENT_WIDTH)).toBe(CLIENT_WIDTH);
  });

  it('should return no radius when the computed radius is zero', () => {
    expect(toButtonCanvasRadius('0px', CLIENT_WIDTH)).toBe(0);
  });

  it('should return no radius when the computed radius carries no number', () => {
    expect(toButtonCanvasRadius('', CLIENT_WIDTH)).toBe(0);
  });

  it('should return the first radius when the computed radius carries two lengths', () => {
    expect(toButtonCanvasRadius('20px 8px', CLIENT_WIDTH)).toBe(20);
  });
});
