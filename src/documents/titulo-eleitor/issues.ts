import type {
  TituloEleitorValidationIssue,
  TituloEleitorValidationIssueCode,
} from './types';

const TITULO_ELEITOR_MESSAGES: Record<
  TituloEleitorValidationIssueCode,
  string
> = {
  TITULO_ELEITOR_EMPTY: 'Titulo de eleitor is required.',
  TITULO_ELEITOR_INVALID_CHECKSUM:
    'Titulo de eleitor check digits are invalid.',
  TITULO_ELEITOR_INVALID_FORMAT:
    'Titulo de eleitor must be unformatted digits or formatted as 0000 0000 0000.',
  TITULO_ELEITOR_INVALID_LENGTH:
    'Titulo de eleitor must contain exactly 12 digits.',
  TITULO_ELEITOR_INVALID_STATE_CODE:
    'Titulo de eleitor must contain a valid electoral state code from 01 to 28.',
  TITULO_ELEITOR_REPEATED_DIGITS:
    'Titulo de eleitor cannot contain the same digit repeated 12 times.',
};

interface CreateIssueOptions {
  readonly expected?: string;
  readonly received?: string;
}

export function createTituloEleitorIssue(
  code: TituloEleitorValidationIssueCode,
  options: CreateIssueOptions = {},
): TituloEleitorValidationIssue {
  return {
    code,
    message: TITULO_ELEITOR_MESSAGES[code],
    ...options,
  };
}
