import { ValidationError } from '../../shared/errors/validation-error';
import { stringifyInput } from '../../shared/input';
import { hasValidNisChecksum } from './checksum';
import {
  NIS_DIGITS_PATTERN,
  NIS_FORMATTED_PATTERN,
  NIS_LENGTH,
  NIS_REPEATED_DIGITS_PATTERN,
} from './constants';
import { formatNisValue } from './formatter';
import { createNisIssue } from './issues';
import { normalizeNis } from './normalize';
import type {
  NisParseResult,
  NisValidationIssue,
  NisValidationIssueCode,
  NisValidationOptions,
  NisValidationResult,
} from './types';

export class NisValidationError extends ValidationError<NisValidationIssueCode> {
  readonly input: unknown;

  constructor(input: unknown, issues: readonly NisValidationIssue[]) {
    super('Invalid NIS.', issues);
    this.name = 'NisValidationError';
    this.input = input;
  }
}

export function validateNis(
  value: unknown,
  options: NisValidationOptions = {},
): NisValidationResult {
  const input = stringifyInput(value).trim();

  if (input.length === 0) {
    return invalid(createNisIssue('NIS_EMPTY'));
  }

  if (
    options.strict === true &&
    !NIS_DIGITS_PATTERN.test(input) &&
    !NIS_FORMATTED_PATTERN.test(input)
  ) {
    return invalid(
      createNisIssue('NIS_INVALID_FORMAT', {
        expected: '00000000000 or 000.00000.00-0',
        received: input,
      }),
    );
  }

  const nis = normalizeNis(input);

  if (nis.length !== NIS_LENGTH) {
    return invalid(
      createNisIssue('NIS_INVALID_LENGTH', {
        expected: `${NIS_LENGTH} digits`,
        received: `${nis.length} digits`,
      }),
    );
  }

  if (NIS_REPEATED_DIGITS_PATTERN.test(nis)) {
    return invalid(createNisIssue('NIS_REPEATED_DIGITS'));
  }

  if (!hasValidNisChecksum(nis)) {
    return invalid(createNisIssue('NIS_INVALID_CHECKSUM'));
  }

  return {
    valid: true,
    value: nis,
    formatted: formatNisValue(nis),
    issues: [],
  };
}

export function isValidNis(
  value: unknown,
  options: NisValidationOptions = {},
): boolean {
  return validateNis(value, options).valid;
}

export function parseNis(
  value: unknown,
  options: NisValidationOptions = {},
): NisParseResult {
  const result = validateNis(value, options);

  if (!result.valid) {
    throw new NisValidationError(value, result.issues);
  }

  return {
    value: result.value,
    formatted: result.formatted,
  };
}

export function assertValidNis(
  value: unknown,
  options: NisValidationOptions = {},
): void {
  parseNis(value, options);
}

function invalid(issue: NisValidationIssue): NisValidationResult {
  return {
    valid: false,
    value: null,
    formatted: null,
    issues: [issue],
  };
}
