import { every } from 'lodash-es';
import { describe, expect, it } from 'vitest';
import { OEN_THEME_COLORS } from '../colors/consts.ts';
import {
  OEN_BUTTON_LIGHT_SCHEME_LABEL_LIGHTNESS,
  OEN_BUTTON_LIGHT_SCHEME_QUERY,
} from './consts.ts';
import { formatButtonLabelColorRules } from './format-button-label-color-rules.ts';

describe('formatButtonLabelColorRules', () => {
  it('should return the white label lightness when the rules are formatted', () => {
    expect(formatButtonLabelColorRules()).toContain(
      `--oen-button-color-l: ${OEN_BUTTON_LIGHT_SCHEME_LABEL_LIGHTNESS};`,
    );
  });

  it('should return a rule behind the light scheme query when the rules are formatted', () => {
    expect(formatButtonLabelColorRules()).toContain(
      `@media ${OEN_BUTTON_LIGHT_SCHEME_QUERY} {`,
    );
  });

  it('should return a rule for the explicitly light themed page when the rules are formatted', () => {
    expect(formatButtonLabelColorRules()).toContain(
      ':where([data-theme=light], .theme-light) .button',
    );
  });

  it('should return a selector for every theme color when the rules are formatted', () => {
    expect(
      every(OEN_THEME_COLORS, ({ name }) =>
        formatButtonLabelColorRules().includes(`.is-${name}`),
      ),
    ).toBe(true);
  });

  it('should not return the plain button selector on its own when the rules are formatted', () => {
    expect(formatButtonLabelColorRules()).not.toContain('.button {');
  });

  it('should return an exclusion for the inverted button when the rules are formatted', () => {
    expect(formatButtonLabelColorRules()).toContain(
      ':not(:where(.is-inverted,',
    );
  });

  it('should return an exclusion for the disabled button when the rules are formatted', () => {
    expect(formatButtonLabelColorRules()).toContain(
      '[disabled], fieldset[disabled] *',
    );
  });

  it('should return an exclusion for the dark themed page when the rules are formatted', () => {
    expect(formatButtonLabelColorRules()).toContain(
      '[data-theme=dark], .theme-dark',
    );
  });

  it('should return rules that end with the closing brace when the rules are formatted', () => {
    expect(formatButtonLabelColorRules().endsWith('}')).toBe(true);
  });
});
