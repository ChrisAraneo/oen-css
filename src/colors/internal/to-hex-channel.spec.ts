import { describe, expect, it } from 'vitest';
import { toHexChannel } from './to-hex-channel.ts';

describe('toHexChannel', () => {
  it('should return two upper case digits when the channel needs both of them', () => {
    expect(toHexChannel(45)).toBe('2D');
  });

  it('should return a leading zero when the channel is below `16`', () => {
    expect(toHexChannel(0)).toBe('00');
    expect(toHexChannel(5)).toBe('05');
    expect(toHexChannel(15)).toBe('0F');
  });

  it('should return `10` when the channel is `16`', () => {
    expect(toHexChannel(16)).toBe('10');
  });

  it('should return `FF` when the channel is the full `255`', () => {
    expect(toHexChannel(255)).toBe('FF');
  });
});
