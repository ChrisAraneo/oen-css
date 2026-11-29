import { pipe } from 'remeda';
import { runEffect } from '../../common/run-effect.ts';
import type { ButtonShadowCast } from '../types/button-shadow-cast.ts';
import type { ButtonShadowShape } from '../types/button-shadow-shape.ts';
import { drawButtonShadowFrame } from './draw-button-shadow-frame.ts';
import { toButtonShadowFrame } from './to-button-shadow-frame.ts';

export const drawButtonCast = (
  context: CanvasRenderingContext2D,
  shape: ButtonShadowShape,
  cast: ButtonShadowCast,
): CanvasRenderingContext2D =>
  pipe(
    context,
    (context) => runEffect(context, () => (context.globalAlpha = cast.alpha)),
    (context) => runEffect(context, () => (context.fillStyle = cast.color)),
    (context) => runEffect(context, () => (context.shadowColor = cast.color)),
    (context) => runEffect(context, () => (context.shadowBlur = cast.blur)),
    (context) =>
      runEffect(context, () => (context.shadowOffsetX = cast.offsetLeft)),
    (context) =>
      runEffect(context, () => (context.shadowOffsetY = cast.offsetTop)),
    (context) =>
      runEffect(context, () =>
        drawButtonShadowFrame(context, shape, toButtonShadowFrame(shape, cast)),
      ),
  );
