import { describe, expect, it } from 'vitest';
import { toRgbHex } from './to-rgb-hex.ts';
import type { HslColor } from './types/hsl-color.ts';

const createHslColor = (
  hueInDegrees: number,
  saturationInPercent: number,
  lightnessInPercent: number,
): HslColor => ({ hueInDegrees, saturationInPercent, lightnessInPercent });

describe('toRgbHex', () => {
  it('should return `#2DE5A7` when the color is the primary green', () => {
    expect(toRgbHex(createHslColor(159.8, 78, 53.7))).toBe('#2DE5A7');
  });

  it('should return `#E55DB4` when the color is the link pink', () => {
    expect(toRgbHex(createHslColor(321.6, 72.3, 63.1))).toBe('#E55DB4');
  });

  it('should return `#2DC1E2` when the color is the info blue', () => {
    expect(toRgbHex(createHslColor(190.9, 75.7, 53.1))).toBe('#2DC1E2');
  });

  it('should return `#2DE52D` when the color is the success green', () => {
    expect(toRgbHex(createHslColor(120, 78, 53.7))).toBe('#2DE52D');
  });

  it('should return `#E5612D` when the color is the warning orange', () => {
    expect(toRgbHex(createHslColor(17, 78, 53.7))).toBe('#E5612D');
  });

  it('should return `#E25A5A` when the color is the danger red', () => {
    expect(toRgbHex(createHslColor(0, 70.1, 62))).toBe('#E25A5A');
  });

  it('should return `#000000` when the lightness is `0`', () => {
    expect(toRgbHex(createHslColor(159.8, 78, 0))).toBe('#000000');
  });

  it('should return `#FFFFFF` when the lightness is `100`', () => {
    expect(toRgbHex(createHslColor(159.8, 78, 100))).toBe('#FFFFFF');
  });

  it('should return `#808080` when the saturation is `0` and the lightness is `50`', () => {
    expect(toRgbHex(createHslColor(159.8, 0, 50))).toBe('#808080');
  });

  it('should return the same hex when the hue is `0` and when the hue is a full turn of `360` degrees', () => {
    expect(toRgbHex(createHslColor(360, 70.1, 62))).toBe(
      toRgbHex(createHslColor(0, 70.1, 62)),
    );
  });

  it('should return a leading zero in every channel when the lightness is `2`', () => {
    expect(toRgbHex(createHslColor(0, 0, 2))).toBe('#050505');
  });

  it('should return six upper case hex digits after the hash when called with any color', () => {
    expect(toRgbHex(createHslColor(159.8, 78, 53.7))).toMatch(/^#[0-9A-F]{6}$/);
  });
});
