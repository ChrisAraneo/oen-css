import { pipe } from 'remeda';
import { runEffect } from '../../common/run-effect.ts';
import {
  OEN_BUTTON_SHADOW_NO_BLUR,
  OEN_BUTTON_SHADOW_NO_COLOR,
  OEN_BUTTON_SHADOW_NO_OFFSET,
} from '../consts.ts';

export const clearButtonShadow = (
  context: CanvasRenderingContext2D,
): CanvasRenderingContext2D =>
  pipe(
    context,
    (context) =>
      runEffect(
        context,
        () => (context.shadowColor = OEN_BUTTON_SHADOW_NO_COLOR),
      ),
    (context) =>
      runEffect(
        context,
        () => (context.shadowBlur = OEN_BUTTON_SHADOW_NO_BLUR),
      ),
    (context) =>
      runEffect(
        context,
        () => (context.shadowOffsetY = OEN_BUTTON_SHADOW_NO_OFFSET),
      ),
  );
