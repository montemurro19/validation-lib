import type { ValidationIssue } from '../../shared/errors/validation-error';

export type CpfValidationIssueCode =
  | 'CPF_EMPTY'
  | 'CPF_INVALID_FORMAT'
  | 'CPF_INVALID_LENGTH'
  | 'CPF_REPEATED_DIGITS'
  | 'CPF_INVALID_CHECKSUM';

export type CpfValidationIssue = ValidationIssue<CpfValidationIssueCode>;

export interface CpfValidationOptions {
  /**
   * When true, accepts only 00000000000 or 000.000.000-00.
   * When false, non-digits are stripped before validation.
   *
   * @default false
   */
  readonly strict?: boolean;
}

export interface CpfFormatOptions {
  /**
   * When true, validates check digits before formatting.
   * When false, only the 11-digit length is required.
   *
   * @default false
   */
  readonly validate?: boolean;
}

export interface CpfParseResult {
  readonly value: string;
  readonly formatted: string;
}

export type CpfValidationResult =
  | (CpfParseResult & {
      readonly valid: true;
      readonly issues: readonly [];
    })
  | {
      readonly valid: false;
      readonly value: null;
      readonly formatted: null;
      readonly issues: readonly CpfValidationIssue[];
    };
