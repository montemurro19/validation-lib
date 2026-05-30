import type { CnsValidationIssue, CnsValidationIssueCode } from './types';

const CNS_MESSAGES: Record<CnsValidationIssueCode, string> = {
  CNS_EMPTY: 'CNS is required.',
  CNS_INVALID_CHECKSUM: 'CNS check digit is invalid.',
  CNS_INVALID_FORMAT: 'CNS must be unformatted digits or formatted as 000 0000 0000 0000.',
  CNS_INVALID_LENGTH: 'CNS must contain exactly 15 digits.',
  CNS_INVALID_START_DIGIT: 'CNS must start with 1, 2, 7, 8 or 9.',
  CNS_REPEATED_DIGITS: 'CNS cannot contain the same digit repeated 15 times.',
};

interface CreateIssueOptions {
  readonly expected?: string;
  readonly received?: string;
}

export function createCnsIssue(
  code: CnsValidationIssueCode,
  options: CreateIssueOptions = {},
): CnsValidationIssue {
  return {
    code,
    message: CNS_MESSAGES[code],
    ...options,
  };
}
