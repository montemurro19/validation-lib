import { ValidationError } from '../../shared/errors/validation-error';
import { hasValidCpfChecksum } from './checksum';
import {
  CPF_DIGITS_PATTERN,
  CPF_FORMATTED_PATTERN,
  CPF_LENGTH,
  CPF_REPEATED_DIGITS_PATTERN,
} from './constants';
import { formatCpfDigits } from './formatter';
import { createCpfIssue } from './issues';
import { stringifyInput } from '../../shared/input';
import { normalizeCpf } from './normalize';
import type {
  CpfParseResult,
  CpfValidationIssue,
  CpfValidationIssueCode,
  CpfValidationOptions,
  CpfValidationResult,
} from './types';

export class CpfValidationError extends ValidationError<CpfValidationIssueCode> {
  readonly input: unknown;

  constructor(input: unknown, issues: readonly CpfValidationIssue[]) {
    super('Invalid CPF.', issues);
    this.name = 'CpfValidationError';
    this.input = input;
  }
}

export function validateCpf(
  value: unknown,
  options: CpfValidationOptions = {},
): CpfValidationResult {
  const input = stringifyInput(value).trim();

  if (input.length === 0) {
    return invalid(createCpfIssue('CPF_EMPTY'));
  }

  if (
    options.strict === true &&
    !CPF_DIGITS_PATTERN.test(input) &&
    !CPF_FORMATTED_PATTERN.test(input)
  ) {
    return invalid(
      createCpfIssue('CPF_INVALID_FORMAT', {
        expected: '00000000000 or 000.000.000-00',
        received: input,
      }),
    );
  }

  const cpf = normalizeCpf(input);

  if (cpf.length !== CPF_LENGTH) {
    return invalid(
      createCpfIssue('CPF_INVALID_LENGTH', {
        expected: `${CPF_LENGTH} digits`,
        received: `${cpf.length} digits`,
      }),
    );
  }

  if (CPF_REPEATED_DIGITS_PATTERN.test(cpf)) {
    return invalid(createCpfIssue('CPF_REPEATED_DIGITS'));
  }

  if (!hasValidCpfChecksum(cpf)) {
    return invalid(createCpfIssue('CPF_INVALID_CHECKSUM'));
  }

  return {
    valid: true,
    value: cpf,
    formatted: formatCpfDigits(cpf),
    issues: [],
  };
}

export function isValidCpf(
  value: unknown,
  options: CpfValidationOptions = {},
): boolean {
  return validateCpf(value, options).valid;
}

export function parseCpf(
  value: unknown,
  options: CpfValidationOptions = {},
): CpfParseResult {
  const result = validateCpf(value, options);

  if (!result.valid) {
    throw new CpfValidationError(value, result.issues);
  }

  return {
    value: result.value,
    formatted: result.formatted,
  };
}

export function assertValidCpf(
  value: unknown,
  options: CpfValidationOptions = {},
): void {
  parseCpf(value, options);
}

function invalid(issue: CpfValidationIssue): CpfValidationResult {
  return {
    valid: false,
    value: null,
    formatted: null,
    issues: [issue],
  };
}
