import { join, map } from 'lodash-es';
import { OEN_THEME_COLORS } from '../colors/consts.ts';
import type { ThemeColor } from '../colors/types/theme-color.ts';
import { OEN_CUSTOM_PROPERTY_PREFIX } from '../namespace/consts.ts';
import {
  OEN_BUTTON_DARK_SCHEME_SELECTORS,
  OEN_BUTTON_KEPT_LABEL_SELECTORS,
  OEN_BUTTON_LIGHT_SCHEME_LABEL_LIGHTNESS,
  OEN_BUTTON_LIGHT_SCHEME_QUERY,
  OEN_BUTTON_LIGHT_SCHEME_SELECTOR,
} from './consts.ts';

const BUTTON_SELECTOR = '.button';

const SELECTOR_SEPARATOR = ', ';

const toColorSelector = ({ name }: ThemeColor): string => `.is-${name}`;

const THEME_COLOR_SELECTOR = `:is(${join(map(OEN_THEME_COLORS, toColorSelector), SELECTOR_SEPARATOR)})`;

const KEPT_LABEL_SELECTOR = `:not(:where(${join([...OEN_BUTTON_KEPT_LABEL_SELECTORS, ...OEN_BUTTON_DARK_SCHEME_SELECTORS], SELECTOR_SEPARATOR)}))`;

const COLORED_BUTTON_SELECTOR = `${BUTTON_SELECTOR}${THEME_COLOR_SELECTOR}${KEPT_LABEL_SELECTOR}`;

const LABEL_DECLARATION = `${OEN_CUSTOM_PROPERTY_PREFIX}button-color-l: ${OEN_BUTTON_LIGHT_SCHEME_LABEL_LIGHTNESS};`;

const QUERIED_RULE = `@media ${OEN_BUTTON_LIGHT_SCHEME_QUERY} {\n  ${COLORED_BUTTON_SELECTOR} {\n    ${LABEL_DECLARATION}\n  }\n}`;

const THEMED_RULE = `${OEN_BUTTON_LIGHT_SCHEME_SELECTOR} ${COLORED_BUTTON_SELECTOR} {\n  ${LABEL_DECLARATION}\n}`;

export const formatButtonLabelColorRules = (): string =>
  `${QUERIED_RULE}\n${THEMED_RULE}`;
