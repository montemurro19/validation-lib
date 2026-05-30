import type { NisValidationIssue, NisValidationIssueCode } from './types';

const NIS_MESSAGES: Record<NisValidationIssueCode, string> = {
  NIS_EMPTY: 'NIS is required.',
  NIS_INVALID_CHECKSUM: 'NIS check digit is invalid.',
  NIS_INVALID_FORMAT: 'NIS must be unformatted digits or formatted as 000.00000.00-0.',
  NIS_INVALID_LENGTH: 'NIS must contain exactly 11 digits.',
  NIS_REPEATED_DIGITS: 'NIS cannot contain the same digit repeated 11 times.',
};

interface CreateIssueOptions {
  readonly expected?: string;
  readonly received?: string;
}

export function createNisIssue(
  code: NisValidationIssueCode,
  options: CreateIssueOptions = {},
): NisValidationIssue {
  return {
    code,
    message: NIS_MESSAGES[code],
    ...options,
  };
}
