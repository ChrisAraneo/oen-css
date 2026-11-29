import { describe, expect, it } from 'vitest';
import { toShadowLength } from './to-shadow-length.ts';

describe('toShadowLength', () => {
  it('should return the length in pixels when called with a whole number', () => {
    expect(toShadowLength(24)).toBe('24px');
  });

  it('should return a bare zero when called with no length', () => {
    expect(toShadowLength(0)).toBe('0');
  });

  it('should return the length in pixels when called with a fraction', () => {
    expect(toShadowLength(0.5)).toBe('0.5px');
  });
});
