import { clamp, divide } from 'lodash-es';
import { match, P } from 'ts-pattern';
import {
  OEN_BUTTON_CANVAS_MAX_PIXEL_RATIO,
  OEN_BUTTON_CANVAS_MIN_PIXEL_RATIO,
  OEN_BUTTON_CANVAS_ORIGIN,
} from '../consts.ts';

export const readButtonCanvasScale = (canvas: HTMLCanvasElement): number =>
  match(canvas.clientWidth)
    .with(
      P.number.lte(OEN_BUTTON_CANVAS_ORIGIN),
      () => OEN_BUTTON_CANVAS_MIN_PIXEL_RATIO,
    )
    .otherwise((clientWidth) =>
      clamp(
        divide(canvas.width, clientWidth),
        OEN_BUTTON_CANVAS_MIN_PIXEL_RATIO,
        OEN_BUTTON_CANVAS_MAX_PIXEL_RATIO,
      ),
    );
