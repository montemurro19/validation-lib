import type { ValidationIssue } from '../../shared/errors/validation-error';

export type CnsModel = 'definitive' | 'provisional';

export type CnsValidationIssueCode =
  | 'CNS_EMPTY'
  | 'CNS_INVALID_FORMAT'
  | 'CNS_INVALID_LENGTH'
  | 'CNS_INVALID_START_DIGIT'
  | 'CNS_REPEATED_DIGITS'
  | 'CNS_INVALID_CHECKSUM';

export type CnsValidationIssue = ValidationIssue<CnsValidationIssueCode>;

export interface CnsValidationOptions {
  /**
   * When true, accepts only 000000000000000 or 000 0000 0000 0000.
   * When false, non-digits are stripped before validation.
   *
   * @default false
   */
  readonly strict?: boolean;
}

export interface CnsFormatOptions {
  /**
   * When true, validates the CNS algorithm before formatting.
   * When false, only the 15-digit length and allowed start digit are required.
   *
   * @default false
   */
  readonly validate?: boolean;
}

export interface CnsParseResult {
  readonly value: string;
  readonly formatted: string;
  readonly model: CnsModel;
}

export type CnsValidationResult =
  | (CnsParseResult & {
      readonly valid: true;
      readonly issues: readonly [];
    })
  | {
      readonly valid: false;
      readonly value: null;
      readonly formatted: null;
      readonly model: null;
      readonly issues: readonly CnsValidationIssue[];
    };
