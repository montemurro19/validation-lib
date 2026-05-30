import type { ValidationIssue } from '../../shared/errors/validation-error';

export type CnpjModel = 'numeric' | 'alphanumeric';

export type CnpjValidationIssueCode =
  | 'CNPJ_EMPTY'
  | 'CNPJ_INVALID_FORMAT'
  | 'CNPJ_INVALID_LENGTH'
  | 'CNPJ_INVALID_CHARACTERS'
  | 'CNPJ_REPEATED_DIGITS'
  | 'CNPJ_INVALID_CHECKSUM';

export type CnpjValidationIssue = ValidationIssue<CnpjValidationIssueCode>;

export interface CnpjValidationOptions {
  /**
   * When true, accepts only 00000000000000 or 00.000.000/0000-00-like input,
   * with uppercase letters allowed in the first 12 positions.
   * When false, formatting punctuation is stripped and letters are uppercased.
   *
   * @default false
   */
  readonly strict?: boolean;
}

export interface CnpjFormatOptions {
  /**
   * When true, validates check digits before formatting.
   * When false, only length and character positions are required.
   *
   * @default false
   */
  readonly validate?: boolean;
}

export interface CnpjParseResult {
  readonly value: string;
  readonly formatted: string;
  readonly model: CnpjModel;
}

export type CnpjValidationResult =
  | (CnpjParseResult & {
      readonly valid: true;
      readonly issues: readonly [];
    })
  | {
      readonly valid: false;
      readonly value: null;
      readonly formatted: null;
      readonly model: null;
      readonly issues: readonly CnpjValidationIssue[];
    };
