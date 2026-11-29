import { pipe } from 'remeda';
import { runEffect } from '../../common/run-effect.ts';
import { OEN_BUTTON_SHADOW_FILL_RULE } from '../consts.ts';
import type { ButtonShadowFrame } from '../types/button-shadow-frame.ts';
import type { ButtonShadowShape } from '../types/button-shadow-shape.ts';
import { drawButtonShadowHole } from './draw-button-shadow-hole.ts';

export const drawButtonShadowFrame = (
  context: CanvasRenderingContext2D,
  shape: ButtonShadowShape,
  { left, top, width, height }: ButtonShadowFrame,
): CanvasRenderingContext2D =>
  pipe(
    context,
    (context) => runEffect(context, () => context.beginPath()),
    (context) =>
      runEffect(context, () => context.rect(left, top, width, height)),
    (context) => runEffect(context, () => drawButtonShadowHole(context, shape)),
    (context) =>
      runEffect(context, () => context.fill(OEN_BUTTON_SHADOW_FILL_RULE)),
  );
