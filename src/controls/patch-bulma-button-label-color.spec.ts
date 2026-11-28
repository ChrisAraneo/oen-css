import { describe, expect, it } from 'vitest';
import { formatButtonLabelColorRules } from './format-button-label-color-rules.ts';
import { patchBulmaButtonLabelColor } from './patch-bulma-button-label-color.ts';

const BULMA_CSS = '.is-clickable {\n  cursor: pointer !important;\n}';

describe('patchBulmaButtonLabelColor', () => {
  it('should return the stylesheet without the rules when they are separated by a blank line', () => {
    expect(
      patchBulmaButtonLabelColor(
        `${BULMA_CSS}\n\n${formatButtonLabelColorRules()}`,
      ),
    ).toBe(BULMA_CSS);
  });

  it('should return the stylesheet without the rules when they are on the next line', () => {
    expect(
      patchBulmaButtonLabelColor(
        `${BULMA_CSS}\n${formatButtonLabelColorRules()}`,
      ),
    ).toBe(BULMA_CSS);
  });

  it('should return the stylesheet unchanged when it carries no button label color rules', () => {
    expect(patchBulmaButtonLabelColor(BULMA_CSS)).toBe(BULMA_CSS);
  });

  it('should return the stylesheet unchanged when the rules are not at the end', () => {
    const css = `${formatButtonLabelColorRules()}\n${BULMA_CSS}`;

    expect(patchBulmaButtonLabelColor(css)).toBe(css);
  });

  it('should return an empty string when the stylesheet is only the rules', () => {
    expect(patchBulmaButtonLabelColor(formatButtonLabelColorRules())).toBe('');
  });
});
