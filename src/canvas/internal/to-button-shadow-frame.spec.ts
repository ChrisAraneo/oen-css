import { describe, expect, it } from 'vitest';
import type { ButtonCanvasSize } from '../types/button-canvas-size.ts';
import type { ButtonShadowCast } from '../types/button-shadow-cast.ts';
import { toButtonShadowFrame } from './to-button-shadow-frame.ts';

const SIZE: ButtonCanvasSize = { width: 172, height: 80 };

const COLOR = 'hsla(141, 53%, 45%, 1)';

const DROP: ButtonShadowCast = {
  offsetLeft: 0,
  offsetTop: 8,
  blur: 24,
  color: COLOR,
  alpha: 0.06,
};

const HALO: ButtonShadowCast = {
  offsetLeft: 0,
  offsetTop: 0,
  blur: 8,
  color: COLOR,
  alpha: 0.08,
};

const SIDE: ButtonShadowCast = {
  offsetLeft: -12,
  offsetTop: 0,
  blur: 16,
  color: COLOR,
  alpha: 0.36,
};

describe('toButtonShadowFrame', () => {
  it('should return a frame that starts outside the canvas when called with a cast', () => {
    expect(toButtonShadowFrame(SIZE, DROP).left).toBe(-32);
  });

  it('should return the same margin on the top as on the left when called with a cast', () => {
    expect(toButtonShadowFrame(SIZE, DROP).top).toBe(
      toButtonShadowFrame(SIZE, DROP).left,
    );
  });

  it('should return a frame wider than the canvas by both margins when called with a cast', () => {
    expect(toButtonShadowFrame(SIZE, DROP).width).toBe(236);
  });

  it('should return a frame taller than the canvas by both margins when called with a cast', () => {
    expect(toButtonShadowFrame(SIZE, DROP).height).toBe(144);
  });

  it('should return a margin of the blur alone when the cast has no offset', () => {
    expect(toButtonShadowFrame(SIZE, HALO).left).toBe(-8);
  });

  it('should return a margin that covers a sideways offset when the cast runs from the right', () => {
    expect(toButtonShadowFrame(SIZE, SIDE).left).toBe(-28);
  });

  it('should return a frame around an empty canvas when the canvas has no pixels', () => {
    expect(toButtonShadowFrame({ width: 0, height: 0 }, HALO)).toEqual({
      left: -8,
      top: -8,
      width: 16,
      height: 16,
    });
  });
});
