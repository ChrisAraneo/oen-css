import { describe, expect, it } from 'vitest';
import { computeHueStep } from './compute-hue-step.ts';

describe('computeHueStep', () => {
  it('should return the offset itself when the hue is `0`', () => {
    expect(computeHueStep(0, 0)).toBe(0);
    expect(computeHueStep(0, 8)).toBe(8);
    expect(computeHueStep(0, 4)).toBe(4);
  });

  it('should return `0` when the hue is a full turn of `360` degrees', () => {
    expect(computeHueStep(360, 0)).toBe(0);
  });

  it('should wrap back into the twelve steps when the hue and the offset pass a full turn', () => {
    expect(computeHueStep(330, 8)).toBe(7);
  });

  it('should return one step per thirty degrees when the hue is a multiple of thirty', () => {
    expect(computeHueStep(30, 0)).toBe(1);
    expect(computeHueStep(90, 0)).toBe(3);
    expect(computeHueStep(180, 0)).toBe(6);
  });

  it('should return a fractional step when the hue falls between two steps', () => {
    expect(computeHueStep(159.8, 0)).toBeCloseTo(5.3267);
  });
});
