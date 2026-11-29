import { describe, expect, it } from 'vitest';
import { OEN_BUTTON_SHADOW_LIGHTNESS } from '../../canvas/consts.ts';
import { formatShadowLayer } from './format-shadow-layer.ts';

describe('formatShadowLayer', () => {
  it('should return the offset, the blur and the button color when called with a layer', () => {
    expect(formatShadowLayer({ offsetTop: 2, blur: 10, alpha: 0.08 })).toBe(
      '0 2px 10px hsla(var(--oen-button-h), var(--oen-button-s), 45%, calc(0.08 * (1 - var(--oen-button-press))))',
    );
  });

  it('should return the shared shadow lightness when called with a layer', () => {
    expect(formatShadowLayer({ offsetTop: 0, blur: 8, alpha: 0.12 })).toContain(
      `, ${OEN_BUTTON_SHADOW_LIGHTNESS}%,`,
    );
  });

  it('should return the alpha of the layer when the layer is faint', () => {
    expect(
      formatShadowLayer({ offsetTop: 8, blur: 24, alpha: 0.06 }),
    ).toContain('calc(0.06 * ');
  });

  it('should return the offset before the blur when called with a layer', () => {
    expect(
      formatShadowLayer({ offsetTop: 8, blur: 24, alpha: 0.12 }),
    ).toContain('0 8px 24px hsla(');
  });

  it('should return a bare zero offset when the layer has no offset', () => {
    expect(formatShadowLayer({ offsetTop: 0, blur: 8, alpha: 0.08 })).toContain(
      '0 0 8px hsla(',
    );
  });

  it('should return an alpha that falls with the press when called with a layer', () => {
    expect(formatShadowLayer({ offsetTop: 0, blur: 8, alpha: 0.08 })).toContain(
      '(1 - var(--oen-button-press))',
    );
  });
});
