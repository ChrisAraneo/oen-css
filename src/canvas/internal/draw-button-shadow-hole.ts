import { map } from 'lodash-es';
import { pipe } from 'remeda';
import { runEffect } from '../../common/run-effect.ts';
import {
  OEN_BUTTON_CANVAS_ORIGIN,
  OEN_BUTTON_SHADOW_CORNERS,
} from '../consts.ts';
import type { ButtonShadowCorner } from '../types/button-shadow-corner.ts';
import type { ButtonShadowShape } from '../types/button-shadow-shape.ts';
import { toButtonShadowCorner } from './to-button-shadow-corner.ts';

const drawCorner = (
  context: CanvasRenderingContext2D,
  shape: ButtonShadowShape,
  corner: ButtonShadowCorner,
): CanvasRenderingContext2D =>
  pipe(
    toButtonShadowCorner(shape, corner),
    ({ cornerLeft, cornerTop, endLeft, endTop }) =>
      runEffect(context, () =>
        context.arcTo(cornerLeft, cornerTop, endLeft, endTop, shape.radius),
      ),
  );

export const drawButtonShadowHole = (
  context: CanvasRenderingContext2D,
  shape: ButtonShadowShape,
): CanvasRenderingContext2D =>
  pipe(
    context,
    (context) =>
      runEffect(context, () =>
        context.moveTo(shape.radius, OEN_BUTTON_CANVAS_ORIGIN),
      ),
    (context) =>
      runEffect(context, () =>
        map(OEN_BUTTON_SHADOW_CORNERS, (corner) =>
          drawCorner(context, shape, corner),
        ),
      ),
    (context) => runEffect(context, () => context.closePath()),
  );
