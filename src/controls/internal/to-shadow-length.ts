import { match } from 'ts-pattern';

const NO_LENGTH_IN_PIXELS = 0;

const NO_LENGTH = '0';

export const toShadowLength = (pixels: number): string =>
  match(pixels)
    .with(NO_LENGTH_IN_PIXELS, () => NO_LENGTH)
    .otherwise((pixels) => `${pixels}px`);
