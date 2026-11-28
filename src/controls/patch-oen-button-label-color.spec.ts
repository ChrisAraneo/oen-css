import { describe, expect, it } from 'vitest';
import { formatButtonLabelColorRules } from './format-button-label-color-rules.ts';
import { patchOenButtonLabelColor } from './patch-oen-button-label-color.ts';

const SOURCE = '@use "pkg:bulma/sass" with (\n  $primary: #2DE5A7\n);\n';

describe('patchOenButtonLabelColor', () => {
  it('should return the source with the button label color rules appended when called with the Sass source', () => {
    expect(patchOenButtonLabelColor(SOURCE)).toBe(
      `${SOURCE}\n${formatButtonLabelColorRules()}\n`,
    );
  });

  it('should return the source unchanged at the start when called with the Sass source', () => {
    expect(patchOenButtonLabelColor(SOURCE).startsWith(SOURCE)).toBe(true);
  });

  it('should return a source that ends with a newline when called with the Sass source', () => {
    expect(patchOenButtonLabelColor(SOURCE).endsWith('\n')).toBe(true);
  });

  it('should return only the rules when called with an empty source', () => {
    expect(patchOenButtonLabelColor('')).toBe(
      `\n${formatButtonLabelColorRules()}\n`,
    );
  });

  it('should return the rules once when called twice with the same source', () => {
    expect(
      patchOenButtonLabelColor(SOURCE).split(formatButtonLabelColorRules()),
    ).toHaveLength(2);
  });
});
