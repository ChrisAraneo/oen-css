import { map } from 'lodash-es';
import { pipe } from 'remeda';
import { runEffect } from '../../common/run-effect.ts';
import {
  OEN_BUTTON_CANVAS_STACK_OPERATION,
  OEN_BUTTON_SHADOW_LAYERS,
} from '../consts.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import type { ButtonShadowShape } from '../types/button-shadow-shape.ts';
import { drawButtonCast } from './draw-button-cast.ts';
import { toButtonShadowCast } from './to-button-shadow-cast.ts';

export const drawEveryButtonShadowLayer = (
  context: CanvasRenderingContext2D,
  palette: ButtonPalette,
  shape: ButtonShadowShape,
  scale: number,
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
      map(OEN_BUTTON_SHADOW_LAYERS, (layer) =>
        drawButtonCast(
          context,
          shape,
          toButtonShadowCast(layer, palette, scale, press),
        ),
      ),
  );
