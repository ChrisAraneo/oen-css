import { join, map, round } from 'lodash-es';
import { pipe } from 'remeda';
import { computeChannelRatio } from './internal/compute-channel-ratio.ts';
import { toHexChannel } from './internal/to-hex-channel.ts';
import type { HslColor } from './types/hsl-color.ts';

const RED_HUE_OFFSET = 0;

const GREEN_HUE_OFFSET = 8;

const BLUE_HUE_OFFSET = 4;

const EVERY_HUE_OFFSET: readonly number[] = Object.freeze([
  RED_HUE_OFFSET,
  GREEN_HUE_OFFSET,
  BLUE_HUE_OFFSET,
]);

const MAXIMUM_CHANNEL = 255;

const HEX_PREFIX = '#';

const NO_SEPARATOR = '';

export const toRgbHex = (hsl: HslColor): string =>
  pipe(
    EVERY_HUE_OFFSET,
    (offsets) => map(offsets, (offset) => computeChannelRatio(hsl, offset)),
    (ratios) => map(ratios, (ratio) => round(ratio * MAXIMUM_CHANNEL)),
    (channels) => map(channels, toHexChannel),
    (digits) => `${HEX_PREFIX}${join(digits, NO_SEPARATOR)}`,
  );
