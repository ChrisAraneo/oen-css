import { clamp } from 'lodash-es';
import type { HslColor } from '../types/hsl-color.ts';
import { computeHueStep } from './compute-hue-step.ts';

const PERCENT_BASIS = 100;

const FULL_RATIO = 1;

const WAVE_RISE_STEP = 3;

const WAVE_FALL_STEP = 9;

const MINIMUM_WAVE = -1;

const MAXIMUM_WAVE = 1;

export const computeChannelRatio = (
  { hueInDegrees, saturationInPercent, lightnessInPercent }: HslColor,
  hueOffset: number,
): number => {
  const lightnessRatio = lightnessInPercent / PERCENT_BASIS;
  const chromaReach =
    (saturationInPercent / PERCENT_BASIS) *
    Math.min(lightnessRatio, FULL_RATIO - lightnessRatio);
  const hueStep = computeHueStep(hueInDegrees, hueOffset);

  return (
    lightnessRatio -
    chromaReach *
      clamp(
        Math.min(hueStep - WAVE_RISE_STEP, WAVE_FALL_STEP - hueStep),
        MINIMUM_WAVE,
        MAXIMUM_WAVE,
      )
  );
};
