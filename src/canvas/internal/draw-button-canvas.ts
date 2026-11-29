import { pipe } from 'remeda';
import { match, P } from 'ts-pattern';
import { runEffect } from '../../common/run-effect.ts';
import {
  OEN_BUTTON_CANVAS_ORIGIN,
  OEN_BUTTON_CANVAS_REPLACE_OPERATION,
  OEN_BUTTON_GRADIENT_FULL_ALPHA,
  OEN_BUTTON_PRESS_NO_PROGRESS,
} from '../consts.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import { drawButtonPress } from './draw-button-press.ts';
import { drawButtonShadow } from './draw-button-shadow.ts';
import { getButtonCanvasContext } from './get-button-canvas-context.ts';
import { readButtonCanvasScale } from './read-button-canvas-scale.ts';
import { toButtonShadowShape } from './to-button-shadow-shape.ts';

const { nullish } = P;

export const drawButtonCanvas = (
  canvas: HTMLCanvasElement,
  source: HTMLCanvasElement,
  palette: ButtonPalette,
  press: number,
  radius: number,
): HTMLCanvasElement =>
  match(getButtonCanvasContext(canvas))
    .with(nullish, () => canvas)
    .otherwise((context) =>
      pipe(
        context,
        (context) => runEffect(context, () => context.resetTransform()),
        (context) =>
          runEffect(
            context,
            () => (context.globalAlpha = OEN_BUTTON_GRADIENT_FULL_ALPHA),
          ),
        (context) =>
          runEffect(
            context,
            () =>
              (context.globalCompositeOperation =
                OEN_BUTTON_CANVAS_REPLACE_OPERATION),
          ),
        (context) =>
          runEffect(context, () =>
            context.drawImage(
              source,
              OEN_BUTTON_CANVAS_ORIGIN,
              OEN_BUTTON_CANVAS_ORIGIN,
              canvas.width,
              canvas.height,
            ),
          ),
        () =>
          match(press)
            .with(P.number.gt(OEN_BUTTON_PRESS_NO_PROGRESS), () =>
              pipe(readButtonCanvasScale(canvas), (scale) =>
                pipe(
                  toButtonShadowShape(
                    { width: canvas.width, height: canvas.height },
                    radius,
                    scale,
                  ),
                  (shape) =>
                    drawButtonShadow(
                      drawButtonPress(canvas, palette, press, shape),
                      palette,
                      press,
                      shape,
                      scale,
                    ),
                ),
              ),
            )
            .otherwise(() => canvas),
      ),
    );
