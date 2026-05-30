import type { ValidationIssue } from '../../shared/errors/validation-error';

export type NisValidationIssueCode =
  | 'NIS_EMPTY'
  | 'NIS_INVALID_FORMAT'
  | 'NIS_INVALID_LENGTH'
  | 'NIS_REPEATED_DIGITS'
  | 'NIS_INVALID_CHECKSUM';

export type NisValidationIssue = ValidationIssue<NisValidationIssueCode>;

export interface NisValidationOptions {
  /**
   * When true, accepts only 00000000000 or 000.00000.00-0.
   * When false, non-digits are stripped before validation.
   *
   * @default false
   */
  readonly strict?: boolean;
}

export interface NisFormatOptions {
  /**
   * When true, validates the check digit before formatting.
   * When false, only the 11-digit length is required.
   *
   * @default false
   */
  readonly validate?: boolean;
}

export interface NisParseResult {
  readonly value: string;
  readonly formatted: string;
}

export type NisValidationResult =
  | (NisParseResult & {
      readonly valid: true;
      readonly issues: readonly [];
    })
  | {
      readonly valid: false;
      readonly value: null;
      readonly formatted: null;
      readonly issues: readonly NisValidationIssue[];
    };
