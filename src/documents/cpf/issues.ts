import type {
  CpfValidationIssue,
  CpfValidationIssueCode,
} from './types';

const CPF_MESSAGES: Record<CpfValidationIssueCode, string> = {
  CPF_EMPTY: 'CPF is required.',
  CPF_INVALID_CHECKSUM: 'CPF check digits are invalid.',
  CPF_INVALID_FORMAT: 'CPF must be unformatted digits or formatted as 000.000.000-00.',
  CPF_INVALID_LENGTH: 'CPF must contain exactly 11 digits.',
  CPF_REPEATED_DIGITS: 'CPF cannot contain the same digit repeated 11 times.',
};

interface CreateIssueOptions {
  readonly expected?: string;
  readonly received?: string;
}

export function createCpfIssue(
  code: CpfValidationIssueCode,
  options: CreateIssueOptions = {},
): CpfValidationIssue {
  return {
    code,
    message: CPF_MESSAGES[code],
    ...options,
  };
}
