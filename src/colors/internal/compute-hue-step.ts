const HUE_STEPS = 12;

const DEGREES_PER_HUE_STEP = 30;

export const computeHueStep = (
  hueInDegrees: number,
  hueOffset: number,
): number => (hueOffset + hueInDegrees / DEGREES_PER_HUE_STEP) % HUE_STEPS;
