import { NisValidationError, validateNis } from './validate';
import { NIS_FORMATTED_PATTERN, NIS_LENGTH } from './constants';
import { formatNisPartialValue, formatNisValue } from './formatter';
import { createNisIssue } from './issues';
import { normalizeNis } from './normalize';
import type { NisFormatOptions } from './types';

export function formatNis(
  value: unknown,
  options: NisFormatOptions = {},
): string {
  if (options.validate === true) {
    const result = validateNis(value);

    if (!result.valid) {
      throw new NisValidationError(value, result.issues);
    }

    return result.formatted;
  }

  const nis = normalizeNis(value);

  if (nis.length !== NIS_LENGTH) {
    throw new NisValidationError(value, [
      createNisIssue('NIS_INVALID_LENGTH', {
        expected: `${NIS_LENGTH} digits`,
        received: `${nis.length} digits`,
      }),
    ]);
  }

  return formatNisValue(nis);
}

export function formatNisPartial(value: unknown): string {
  return formatNisPartialValue(normalizeNis(value));
}

export function isFormattedNis(value: unknown): boolean {
  return typeof value === 'string' && NIS_FORMATTED_PATTERN.test(value);
}
