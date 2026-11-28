import { describe, expect, it } from 'vitest';
import type { HslColor } from '../types/hsl-color.ts';
import { computeChannelRatio } from './compute-channel-ratio.ts';

const RED_HUE_OFFSET = 0;

const GREEN_HUE_OFFSET = 8;

const BLUE_HUE_OFFSET = 4;

const RATIO_DECIMAL_PLACES = 4;

const PRIMARY: HslColor = {
  hueInDegrees: 159.8,
  saturationInPercent: 78,
  lightnessInPercent: 53.7,
};

const BLACK: HslColor = {
  hueInDegrees: 159.8,
  saturationInPercent: 78,
  lightnessInPercent: 0,
};

const WHITE: HslColor = {
  hueInDegrees: 159.8,
  saturationInPercent: 78,
  lightnessInPercent: 100,
};

const MID_GREY: HslColor = {
  hueInDegrees: 159.8,
  saturationInPercent: 0,
  lightnessInPercent: 50,
};

const VIVID_RED: HslColor = {
  hueInDegrees: 0,
  saturationInPercent: 100,
  lightnessInPercent: 50,
};

describe('computeChannelRatio', () => {
  it('should return the ratio of each channel when the color is the primary green', () => {
    expect(computeChannelRatio(PRIMARY, RED_HUE_OFFSET)).toBeCloseTo(
      0.17586,
      RATIO_DECIMAL_PLACES,
    );
    expect(computeChannelRatio(PRIMARY, GREEN_HUE_OFFSET)).toBeCloseTo(
      0.89814,
      RATIO_DECIMAL_PLACES,
    );
    expect(computeChannelRatio(PRIMARY, BLUE_HUE_OFFSET)).toBeCloseTo(
      0.654972,
      RATIO_DECIMAL_PLACES,
    );
  });

  it('should return `0` for every channel when the lightness is `0`', () => {
    expect(computeChannelRatio(BLACK, RED_HUE_OFFSET)).toBe(0);
    expect(computeChannelRatio(BLACK, GREEN_HUE_OFFSET)).toBe(0);
    expect(computeChannelRatio(BLACK, BLUE_HUE_OFFSET)).toBe(0);
  });

  it('should return `1` for every channel when the lightness is `100`', () => {
    expect(computeChannelRatio(WHITE, RED_HUE_OFFSET)).toBe(1);
    expect(computeChannelRatio(WHITE, GREEN_HUE_OFFSET)).toBe(1);
    expect(computeChannelRatio(WHITE, BLUE_HUE_OFFSET)).toBe(1);
  });

  it('should return the lightness ratio for every channel when the saturation is `0`', () => {
    expect(computeChannelRatio(MID_GREY, RED_HUE_OFFSET)).toBe(0.5);
    expect(computeChannelRatio(MID_GREY, GREEN_HUE_OFFSET)).toBe(0.5);
    expect(computeChannelRatio(MID_GREY, BLUE_HUE_OFFSET)).toBe(0.5);
  });

  it('should return a full red channel and empty green and blue channels when the hue is `0` and the saturation is `100`', () => {
    expect(computeChannelRatio(VIVID_RED, RED_HUE_OFFSET)).toBe(1);
    expect(computeChannelRatio(VIVID_RED, GREEN_HUE_OFFSET)).toBe(0);
    expect(computeChannelRatio(VIVID_RED, BLUE_HUE_OFFSET)).toBe(0);
  });
});
