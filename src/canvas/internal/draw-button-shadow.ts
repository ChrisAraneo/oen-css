import { pipe } from 'remeda';
import { match, P } from 'ts-pattern';
import { runEffect } from '../../common/run-effect.ts';
import type { ButtonPalette } from '../types/button-palette.ts';
import type { ButtonShadowShape } from '../types/button-shadow-shape.ts';
import { clearButtonShadow } from './clear-button-shadow.ts';
import { drawEveryButtonShadowLayer } from './draw-every-button-shadow-layer.ts';
import { getButtonCanvasContext } from './get-button-canvas-context.ts';

const { nullish } = P;

export const drawButtonShadow = (
  canvas: HTMLCanvasElement,
  palette: ButtonPalette,
  press: number,
  shape: ButtonShadowShape,
  scale: number,
): HTMLCanvasElement =>
  match(getButtonCanvasContext(canvas))
    .with(nullish, () => canvas)
    .otherwise((context) =>
      pipe(
        context,
        (context) => runEffect(context, () => context.resetTransform()),
        (context) =>
          runEffect(context, () =>
            drawEveryButtonShadowLayer(context, palette, shape, scale, press),
          ),
        (context) => clearButtonShadow(context),
        () => canvas,
      ),
    );
