export {
  TITULO_ELEITOR_CHECK_DIGITS_LENGTH,
  TITULO_ELEITOR_DIGITS_PATTERN,
  TITULO_ELEITOR_FORMATTED_PATTERN,
  TITULO_ELEITOR_LENGTH,
  TITULO_ELEITOR_SEQUENCE_LENGTH,
  TITULO_ELEITOR_STATE_CODE_LENGTH,
  TITULO_ELEITOR_STATES,
} from './documents/titulo-eleitor/constants';
export {
  TituloEleitorValidationError,
  assertValidTituloEleitor,
  getTituloEleitorState,
  isValidTituloEleitor,
  parseTituloEleitor,
  validateTituloEleitor,
} from './documents/titulo-eleitor/validate';
export {
  formatTituloEleitor,
  formatTituloEleitorPartial,
  isFormattedTituloEleitor,
} from './documents/titulo-eleitor/format';
export { normalizeTituloEleitor } from './documents/titulo-eleitor/normalize';
export type {
  TituloEleitorFormatOptions,
  TituloEleitorParseResult,
  TituloEleitorState,
  TituloEleitorStateCode,
  TituloEleitorValidationIssue,
  TituloEleitorValidationIssueCode,
  TituloEleitorValidationOptions,
  TituloEleitorValidationResult,
} from './documents/titulo-eleitor/types';
