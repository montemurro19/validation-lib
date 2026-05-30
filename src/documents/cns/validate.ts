import { ValidationError } from '../../shared/errors/validation-error';
import { stringifyInput } from '../../shared/input';
import {
  hasValidDefinitiveCnsChecksum,
  hasValidProvisionalCnsChecksum,
} from './checksum';
import {
  CNS_ALLOWED_START_DIGITS,
  CNS_DEFINITIVE_START_DIGITS,
  CNS_DIGITS_PATTERN,
  CNS_FORMATTED_PATTERN,
  CNS_LENGTH,
  CNS_PROVISIONAL_START_DIGITS,
  CNS_REPEATED_DIGITS_PATTERN,
} from './constants';
import { formatCnsValue } from './formatter';
import { createCnsIssue } from './issues';
import { normalizeCns } from './normalize';
import type {
  CnsModel,
  CnsParseResult,
  CnsValidationIssue,
  CnsValidationIssueCode,
  CnsValidationOptions,
  CnsValidationResult,
} from './types';

export class CnsValidationError extends ValidationError<CnsValidationIssueCode> {
  readonly input: unknown;

  constructor(input: unknown, issues: readonly CnsValidationIssue[]) {
    super('Invalid CNS.', issues);
    this.name = 'CnsValidationError';
    this.input = input;
  }
}

export function validateCns(
  value: unknown,
  options: CnsValidationOptions = {},
): CnsValidationResult {
  const input = stringifyInput(value).trim();

  if (input.length === 0) {
    return invalid(createCnsIssue('CNS_EMPTY'));
  }

  if (
    options.strict === true &&
    !CNS_DIGITS_PATTERN.test(input) &&
    !CNS_FORMATTED_PATTERN.test(input)
  ) {
    return invalid(
      createCnsIssue('CNS_INVALID_FORMAT', {
        expected: '000000000000000 or 000 0000 0000 0000',
        received: input,
      }),
    );
  }

  const cns = normalizeCns(input);

  if (cns.length !== CNS_LENGTH) {
    return invalid(
      createCnsIssue('CNS_INVALID_LENGTH', {
        expected: `${CNS_LENGTH} digits`,
        received: `${cns.length} digits`,
      }),
    );
  }

  if (CNS_REPEATED_DIGITS_PATTERN.test(cns)) {
    return invalid(createCnsIssue('CNS_REPEATED_DIGITS'));
  }

  const model = getCnsModel(cns);

  if (model === null) {
    return invalid(
      createCnsIssue('CNS_INVALID_START_DIGIT', {
        expected: CNS_ALLOWED_START_DIGITS.join(', '),
        received: cns.charAt(0),
      }),
    );
  }

  const hasValidChecksum =
    model === 'definitive'
      ? hasValidDefinitiveCnsChecksum(cns)
      : hasValidProvisionalCnsChecksum(cns);

  if (!hasValidChecksum) {
    return invalid(createCnsIssue('CNS_INVALID_CHECKSUM'));
  }

  return {
    valid: true,
    value: cns,
    formatted: formatCnsValue(cns),
    model,
    issues: [],
  };
}

export function isValidCns(
  value: unknown,
  options: CnsValidationOptions = {},
): boolean {
  return validateCns(value, options).valid;
}

export function parseCns(
  value: unknown,
  options: CnsValidationOptions = {},
): CnsParseResult {
  const result = validateCns(value, options);

  if (!result.valid) {
    throw new CnsValidationError(value, result.issues);
  }

  return {
    value: result.value,
    formatted: result.formatted,
    model: result.model,
  };
}

export function assertValidCns(
  value: unknown,
  options: CnsValidationOptions = {},
): void {
  parseCns(value, options);
}

export function getCnsModel(cns: string): CnsModel | null {
  const startDigit = cns.charAt(0);

  if (CNS_DEFINITIVE_START_DIGITS.includes(startDigit as '1' | '2')) {
    return 'definitive';
  }

  if (CNS_PROVISIONAL_START_DIGITS.includes(startDigit as '7' | '8' | '9')) {
    return 'provisional';
  }

  return null;
}

function invalid(issue: CnsValidationIssue): CnsValidationResult {
  return {
    valid: false,
    value: null,
    formatted: null,
    model: null,
    issues: [issue],
  };
}
