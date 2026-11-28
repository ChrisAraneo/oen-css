import { escapeRegExp, replace } from 'lodash-es';
import { formatButtonLabelColorRules } from './format-button-label-color-rules.ts';

const NOTHING = '';

const BUTTON_LABEL_COLOR_RULES_AT_END = new RegExp(
  `\n*${escapeRegExp(formatButtonLabelColorRules())}$`,
);

export const patchBulmaButtonLabelColor = (css: string): string =>
  replace(css, BUTTON_LABEL_COLOR_RULES_AT_END, NOTHING);
