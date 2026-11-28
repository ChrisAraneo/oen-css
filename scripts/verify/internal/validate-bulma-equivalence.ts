import { size } from 'lodash-es';
import { pipe } from 'remeda';
import { toStylesheetBody } from '../../../src/banner/to-stylesheet-body.ts';
import { patchBulmaButtonCanvas } from '../../../src/canvas/patch-bulma-button-canvas.ts';
import { patchBulmaButtonBorder } from '../../../src/controls/patch-bulma-button-border.ts';
import { patchBulmaButtonLabelColor } from '../../../src/controls/patch-bulma-button-label-color.ts';
import { patchBulmaButtonLabel } from '../../../src/controls/patch-bulma-button-label.ts';
import { patchBulmaButtonPress } from '../../../src/controls/patch-bulma-button-press.ts';
import { patchBulmaButtonRadius } from '../../../src/controls/patch-bulma-button-radius.ts';
import { patchBulmaButtonShadow } from '../../../src/controls/patch-bulma-button-shadow.ts';
import { patchBulmaNamespace } from '../../../src/namespace/patch-bulma-namespace.ts';
import { parsePackageManifest } from '../../common/parse-package-manifest.ts';
import type { CheckResult } from '../types/check-result.ts';
import type { VerifyInputs } from '../types/verify-inputs.ts';
import { computeStylesheetDifferences } from './compute-stylesheet-differences.ts';
import { filterUnthemedDifferences } from './filter-unthemed-differences.ts';
import { formatEquivalenceIssue } from './format-equivalence-issue.ts';

const CHECK_NAME = 'output is Bulma, re-namespaced and re-themed, nothing else';

const BYTE_COUNT_LOCALE = 'en-US';

export const validateBulmaEquivalence = ({
  stylesheet,
  bulmaManifest,
  upstreamBulmaStylesheet,
}: VerifyInputs): CheckResult =>
  pipe(
    {
      ours: patchBulmaNamespace(
        patchBulmaButtonRadius(
          patchBulmaButtonBorder(
            patchBulmaButtonShadow(
              patchBulmaButtonLabel(
                patchBulmaButtonLabelColor(
                  patchBulmaButtonPress(
                    patchBulmaButtonCanvas(toStylesheetBody(stylesheet.text)),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      theirs: toStylesheetBody(upstreamBulmaStylesheet.css),
    },
    ({ ours, theirs }) => ({
      ours,
      differences: computeStylesheetDifferences(ours, theirs),
    }),
    ({ ours, differences }) => ({
      name: CHECK_NAME,
      detail: `Bulma v${parsePackageManifest(bulmaManifest.text).version} apart from ${size(differences)} theme declarations and the Oen button rules (${size(ours).toLocaleString(BYTE_COUNT_LOCALE)} bytes compared)`,
      issue: formatEquivalenceIssue(filterUnthemedDifferences(differences)),
    }),
  );
