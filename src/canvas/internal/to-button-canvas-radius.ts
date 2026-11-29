import { nth, toFinite } from 'lodash-es';
import { match, P } from 'ts-pattern';
import { OEN_BUTTON_SHADOW_NO_RADIUS } from '../consts.ts';

const { nullish } = P;

const RADIUS_PATTERN = /\d+(\.\d+)?/;

const PERCENT = '%';

const FIRST_MATCH = 0;

const toParsedRadius = (radius: string): number =>
  match(radius.match(RADIUS_PATTERN))
    .with(nullish, () => OEN_BUTTON_SHADOW_NO_RADIUS)
    .otherwise((found) => toFinite(nth(found, FIRST_MATCH)));

export const toButtonCanvasRadius = (
  radius: string,
  clientWidth: number,
): number =>
  match(radius)
    .with(P.string.endsWith(PERCENT), () => toFinite(clientWidth))
    .otherwise(() => toParsedRadius(radius));
