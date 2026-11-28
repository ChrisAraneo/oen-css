import { formatButtonLabelColorRules } from './format-button-label-color-rules.ts';

export const patchOenButtonLabelColor = (source: string): string =>
  `${source}\n${formatButtonLabelColorRules()}\n`;
