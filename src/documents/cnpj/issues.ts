import type {
  CnpjValidationIssue,
  CnpjValidationIssueCode,
} from './types';

const CNPJ_MESSAGES: Record<CnpjValidationIssueCode, string> = {
  CNPJ_EMPTY: 'CNPJ is required.',
  CNPJ_INVALID_CHARACTERS:
    'CNPJ must contain 12 alphanumeric characters followed by 2 numeric check digits.',
  CNPJ_INVALID_CHECKSUM: 'CNPJ check digits are invalid.',
  CNPJ_INVALID_FORMAT:
    'CNPJ must be unformatted or formatted as 00.000.000/0000-00, with letters allowed in the first 12 positions.',
  CNPJ_INVALID_LENGTH: 'CNPJ must contain exactly 14 characters.',
  CNPJ_REPEATED_DIGITS: 'CNPJ cannot contain the same digit repeated 14 times.',
};

interface CreateIssueOptions {
  readonly expected?: string;
  readonly received?: string;
}

export function createCnpjIssue(
  code: CnpjValidationIssueCode,
  options: CreateIssueOptions = {},
): CnpjValidationIssue {
  return {
    code,
    message: CNPJ_MESSAGES[code],
    ...options,
  };
}
