import { padStart, toUpper } from 'lodash-es';
import { HEX_RADIX } from './consts.ts';

const HEX_CHANNEL_LENGTH = 2;

const HEX_PAD_DIGIT = '0';

export const toHexChannel = (channel: number): string =>
  toUpper(
    padStart(channel.toString(HEX_RADIX), HEX_CHANNEL_LENGTH, HEX_PAD_DIGIT),
  );
