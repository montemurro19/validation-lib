export {
  CNS_ALLOWED_START_DIGITS,
  CNS_CHECK_DIGITS_LENGTH,
  CNS_DEFINITIVE_BASE_LENGTH,
  CNS_DEFINITIVE_START_DIGITS,
  CNS_DIGITS_PATTERN,
  CNS_FORMATTED_PATTERN,
  CNS_LENGTH,
  CNS_PROVISIONAL_START_DIGITS,
} from './documents/cns/constants';
export {
  CnsValidationError,
  CnsValidationError as CartaoSusValidationError,
  assertValidCns,
  assertValidCns as assertValidCartaoSus,
  getCnsModel,
  getCnsModel as getCartaoSusModel,
  isValidCns,
  isValidCns as isValidCartaoSus,
  parseCns,
  parseCns as parseCartaoSus,
  validateCns,
  validateCns as validateCartaoSus,
} from './documents/cns/validate';
export {
  formatCns,
  formatCns as formatCartaoSus,
  formatCnsPartial,
  formatCnsPartial as formatCartaoSusPartial,
  isFormattedCns,
  isFormattedCns as isFormattedCartaoSus,
} from './documents/cns/format';
export {
  normalizeCns,
  normalizeCns as normalizeCartaoSus,
} from './documents/cns/normalize';
export type {
  CnsFormatOptions,
  CnsFormatOptions as CartaoSusFormatOptions,
  CnsModel,
  CnsModel as CartaoSusModel,
  CnsParseResult,
  CnsParseResult as CartaoSusParseResult,
  CnsValidationIssue,
  CnsValidationIssue as CartaoSusValidationIssue,
  CnsValidationIssueCode,
  CnsValidationIssueCode as CartaoSusValidationIssueCode,
  CnsValidationOptions,
  CnsValidationOptions as CartaoSusValidationOptions,
  CnsValidationResult,
  CnsValidationResult as CartaoSusValidationResult,
} from './documents/cns/types';
