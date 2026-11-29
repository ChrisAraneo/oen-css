import { OEN_BUTTON_SHADOW_LIGHTNESS } from '../../canvas/consts.ts';
import type { ButtonShadowLayer } from '../../canvas/types/button-shadow-layer.ts';
import { OEN_CUSTOM_PROPERTY_PREFIX } from '../../namespace/consts.ts';
import { toShadowLength } from './to-shadow-length.ts';

const BUTTON_HUE = `var(${OEN_CUSTOM_PROPERTY_PREFIX}button-h)`;

const BUTTON_SATURATION = `var(${OEN_CUSTOM_PROPERTY_PREFIX}button-s)`;

const BUTTON_PRESS = `var(${OEN_CUSTOM_PROPERTY_PREFIX}button-press)`;

const NO_OFFSET_LEFT = '0';

const toUnpressedAlpha = (alpha: number): string =>
  `calc(${alpha} * (1 - ${BUTTON_PRESS}))`;

export const formatShadowLayer = ({
  offsetTop,
  blur,
  alpha,
}: ButtonShadowLayer): string =>
  `${NO_OFFSET_LEFT} ${toShadowLength(offsetTop)} ${toShadowLength(blur)} hsla(${BUTTON_HUE}, ${BUTTON_SATURATION}, ${OEN_BUTTON_SHADOW_LIGHTNESS}%, ${toUnpressedAlpha(alpha)})`;
