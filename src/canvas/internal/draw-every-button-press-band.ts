import { map } from 'lodash-es';
import { pipe } from 'remeda';
import { runEffect } from '../../common/run-effect.ts';
import {
  OEN_BUTTON_CANVAS_STACK_OPERATION,
  OEN_BUTTON_PRESS_BANDS,
} from '../consts.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import type { ButtonShadowShape } from '../types/button-shadow-shape.ts';
import { drawButtonCast } from './draw-button-cast.ts';
import { toButtonPressCast } from './to-button-press-cast.ts';

export const drawEveryButtonPressBand = (
  context: CanvasRenderingContext2D,
  palette: ButtonPalette,
  shape: ButtonShadowShape,
  press: number,
): readonly CanvasRenderingContext2D[] =>
  pipe(
    context,
    (context) =>
      runEffect(
        context,
        () =>
          (context.globalCompositeOperation =
            OEN_BUTTON_CANVAS_STACK_OPERATION),
      ),
    (context) =>
      map(OEN_BUTTON_PRESS_BANDS, (band) =>
        drawButtonCast(
          context,
          shape,
          toButtonPressCast(band, palette, shape, press),
        ),
      ),
  );
