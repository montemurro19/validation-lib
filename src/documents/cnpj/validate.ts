import { ValidationError } from '../../shared/errors/validation-error';
import { stringifyInput } from '../../shared/input';
import { hasValidCnpjChecksum } from './checksum';
import {
  CNPJ_FORMATTED_PATTERN,
  CNPJ_LENGTH,
  CNPJ_NORMALIZED_PATTERN,
  CNPJ_REPEATED_DIGITS_PATTERN,
  CNPJ_UNFORMATTED_PATTERN,
} from './constants';
import { formatCnpjValue } from './formatter';
import { createCnpjIssue } from './issues';
import { normalizeCnpj } from './normalize';
import type {
  CnpjModel,
  CnpjParseResult,
  CnpjValidationIssue,
  CnpjValidationIssueCode,
  CnpjValidationOptions,
  CnpjValidationResult,
} from './types';

export class CnpjValidationError extends ValidationError<CnpjValidationIssueCode> {
  readonly input: unknown;

  constructor(input: unknown, issues: readonly CnpjValidationIssue[]) {
    super('Invalid CNPJ.', issues);
    this.name = 'CnpjValidationError';
    this.input = input;
  }
}

export function validateCnpj(
  value: unknown,
  options: CnpjValidationOptions = {},
): CnpjValidationResult {
  const input = stringifyInput(value).trim();

  if (input.length === 0) {
    return invalid(createCnpjIssue('CNPJ_EMPTY'));
  }

  if (
    options.strict === true &&
    !CNPJ_UNFORMATTED_PATTERN.test(input) &&
    !CNPJ_FORMATTED_PATTERN.test(input)
  ) {
    return invalid(
      createCnpjIssue('CNPJ_INVALID_FORMAT', {
        expected: '00000000000000 or 00.000.000/0000-00',
        received: input,
      }),
    );
  }

  const cnpj = normalizeCnpj(input);

  if (cnpj.length !== CNPJ_LENGTH) {
    return invalid(
      createCnpjIssue('CNPJ_INVALID_LENGTH', {
        expected: `${CNPJ_LENGTH} characters`,
        received: `${cnpj.length} characters`,
      }),
    );
  }

  if (!CNPJ_NORMALIZED_PATTERN.test(cnpj)) {
    return invalid(
      createCnpjIssue('CNPJ_INVALID_CHARACTERS', {
        expected: '12 alphanumeric characters followed by 2 numeric check digits',
        received: cnpj,
      }),
    );
  }

  if (CNPJ_REPEATED_DIGITS_PATTERN.test(cnpj)) {
    return invalid(createCnpjIssue('CNPJ_REPEATED_DIGITS'));
  }

  if (!hasValidCnpjChecksum(cnpj)) {
    return invalid(createCnpjIssue('CNPJ_INVALID_CHECKSUM'));
  }

  return {
    valid: true,
    value: cnpj,
    formatted: formatCnpjValue(cnpj),
    model: getCnpjModel(cnpj),
    issues: [],
  };
}

export function isValidCnpj(
  value: unknown,
  options: CnpjValidationOptions = {},
): boolean {
  return validateCnpj(value, options).valid;
}

export function parseCnpj(
  value: unknown,
  options: CnpjValidationOptions = {},
): CnpjParseResult {
  const result = validateCnpj(value, options);

  if (!result.valid) {
    throw new CnpjValidationError(value, result.issues);
  }

  return {
    value: result.value,
    formatted: result.formatted,
    model: result.model,
  };
}

export function assertValidCnpj(
  value: unknown,
  options: CnpjValidationOptions = {},
): void {
  parseCnpj(value, options);
}

function getCnpjModel(cnpj: string): CnpjModel {
  return /\D/.test(cnpj.slice(0, 12)) ? 'alphanumeric' : 'numeric';
}

function invalid(issue: CnpjValidationIssue): CnpjValidationResult {
  return {
    valid: false,
    value: null,
    formatted: null,
    model: null,
    issues: [issue],
  };
}
