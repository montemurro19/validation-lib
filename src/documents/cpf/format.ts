import { CpfValidationError, validateCpf } from './validate';
import { CPF_LENGTH, CPF_FORMATTED_PATTERN } from './constants';
import { formatCpfDigits, formatCpfPartialDigits } from './formatter';
import { createCpfIssue } from './issues';
import { normalizeCpf } from './normalize';
import type { CpfFormatOptions } from './types';

export function formatCpf(
  value: unknown,
  options: CpfFormatOptions = {},
): string {
  if (options.validate === true) {
    const result = validateCpf(value);

    if (!result.valid) {
      throw new CpfValidationError(value, result.issues);
    }

    return result.formatted;
  }

  const cpf = normalizeCpf(value);

  if (cpf.length !== CPF_LENGTH) {
    throw new CpfValidationError(value, [
      createCpfIssue('CPF_INVALID_LENGTH', {
        expected: `${CPF_LENGTH} digits`,
        received: `${cpf.length} digits`,
      }),
    ]);
  }

  return formatCpfDigits(cpf);
}

export function formatCpfPartial(value: unknown): string {
  return formatCpfPartialDigits(normalizeCpf(value));
}

export function isFormattedCpf(value: unknown): boolean {
  return typeof value === 'string' && CPF_FORMATTED_PATTERN.test(value);
}
