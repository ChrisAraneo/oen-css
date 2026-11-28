import { pipe } from 'remeda';
import { patchOenButtonCanvas } from '../canvas/patch-oen-button-canvas.ts';
import { patchOenButtonBorder } from '../controls/patch-oen-button-border.ts';
import { patchOenButtonLabelColor } from '../controls/patch-oen-button-label-color.ts';
import { patchOenButtonLabel } from '../controls/patch-oen-button-label.ts';
import { patchOenButtonPress } from '../controls/patch-oen-button-press.ts';
import { patchOenButtonRadius } from '../controls/patch-oen-button-radius.ts';
import { patchOenButtonShadow } from '../controls/patch-oen-button-shadow.ts';
import { formatConfiguration } from './internal/format-configuration.ts';
import { formatUseStatement } from './internal/format-use-statement.ts';
import { toBulmaConfiguration } from './internal/to-bulma-configuration.ts';
import { toIndentedVariables } from './internal/to-indented-variables.ts';

export const toOenStylesheetSource = (): string =>
  pipe(
    toBulmaConfiguration(),
    toIndentedVariables,
    formatConfiguration,
    formatUseStatement,
    patchOenButtonRadius,
    patchOenButtonBorder,
    patchOenButtonShadow,
    patchOenButtonLabel,
    patchOenButtonLabelColor,
    patchOenButtonPress,
    patchOenButtonCanvas,
  );
