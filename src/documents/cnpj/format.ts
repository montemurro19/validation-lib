import { CnpjValidationError, validateCnpj } from './validate';
import {
  CNPJ_FORMATTED_PATTERN,
  CNPJ_LENGTH,
  CNPJ_NORMALIZED_PATTERN,
} from './constants';
import { formatCnpjPartialValue, formatCnpjValue } from './formatter';
import { createCnpjIssue } from './issues';
import { normalizeCnpj } from './normalize';
import type { CnpjFormatOptions } from './types';

export function formatCnpj(
  value: unknown,
  options: CnpjFormatOptions = {},
): string {
  if (options.validate === true) {
    const result = validateCnpj(value);

    if (!result.valid) {
      throw new CnpjValidationError(value, result.issues);
    }

    return result.formatted;
  }

  const cnpj = normalizeCnpj(value);

  if (cnpj.length !== CNPJ_LENGTH) {
    throw new CnpjValidationError(value, [
      createCnpjIssue('CNPJ_INVALID_LENGTH', {
        expected: `${CNPJ_LENGTH} characters`,
        received: `${cnpj.length} characters`,
      }),
    ]);
  }

  if (!CNPJ_NORMALIZED_PATTERN.test(cnpj)) {
    throw new CnpjValidationError(value, [
      createCnpjIssue('CNPJ_INVALID_CHARACTERS', {
        expected: '12 alphanumeric characters followed by 2 numeric check digits',
        received: cnpj,
      }),
    ]);
  }

  return formatCnpjValue(cnpj);
}

export function formatCnpjPartial(value: unknown): string {
  return formatCnpjPartialValue(normalizeCnpj(value));
}

export function isFormattedCnpj(value: unknown): boolean {
  return typeof value === 'string' && CNPJ_FORMATTED_PATTERN.test(value);
}
