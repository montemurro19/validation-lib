import { CnsValidationError, getCnsModel, validateCns } from './validate';
import { CNS_FORMATTED_PATTERN, CNS_LENGTH } from './constants';
import { formatCnsPartialValue, formatCnsValue } from './formatter';
import { createCnsIssue } from './issues';
import { normalizeCns } from './normalize';
import type { CnsFormatOptions } from './types';

export function formatCns(
  value: unknown,
  options: CnsFormatOptions = {},
): string {
  if (options.validate === true) {
    const result = validateCns(value);

    if (!result.valid) {
      throw new CnsValidationError(value, result.issues);
    }

    return result.formatted;
  }

  const cns = normalizeCns(value);

  if (cns.length !== CNS_LENGTH) {
    throw new CnsValidationError(value, [
      createCnsIssue('CNS_INVALID_LENGTH', {
        expected: `${CNS_LENGTH} digits`,
        received: `${cns.length} digits`,
      }),
    ]);
  }

  if (getCnsModel(cns) === null) {
    throw new CnsValidationError(value, [
      createCnsIssue('CNS_INVALID_START_DIGIT', {
        expected: '1, 2, 7, 8 or 9',
        received: cns.charAt(0),
      }),
    ]);
  }

  return formatCnsValue(cns);
}

export function formatCnsPartial(value: unknown): string {
  return formatCnsPartialValue(normalizeCns(value));
}

export function isFormattedCns(value: unknown): boolean {
  return typeof value === 'string' && CNS_FORMATTED_PATTERN.test(value);
}
