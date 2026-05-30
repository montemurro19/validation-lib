import type {
  TITULO_ELEITOR_STATES,
} from './constants';
import type { ValidationIssue } from '../../shared/errors/validation-error';

export type TituloEleitorStateCode = keyof typeof TITULO_ELEITOR_STATES;
export type TituloEleitorState =
  (typeof TITULO_ELEITOR_STATES)[TituloEleitorStateCode];

export type TituloEleitorValidationIssueCode =
  | 'TITULO_ELEITOR_EMPTY'
  | 'TITULO_ELEITOR_INVALID_FORMAT'
  | 'TITULO_ELEITOR_INVALID_LENGTH'
  | 'TITULO_ELEITOR_INVALID_STATE_CODE'
  | 'TITULO_ELEITOR_REPEATED_DIGITS'
  | 'TITULO_ELEITOR_INVALID_CHECKSUM';

export type TituloEleitorValidationIssue =
  ValidationIssue<TituloEleitorValidationIssueCode>;

export interface TituloEleitorValidationOptions {
  /**
   * When true, accepts only 000000000000 or 0000 0000 0000.
   * When false, non-digits are stripped before validation.
   *
   * @default false
   */
  readonly strict?: boolean;
}

export interface TituloEleitorFormatOptions {
  /**
   * When true, validates check digits before formatting.
   * When false, only the 12-digit length and UF code are required.
   *
   * @default false
   */
  readonly validate?: boolean;
}

export interface TituloEleitorParseResult {
  readonly value: string;
  readonly formatted: string;
  readonly stateCode: TituloEleitorStateCode;
  readonly state: TituloEleitorState;
}

export type TituloEleitorValidationResult =
  | (TituloEleitorParseResult & {
      readonly valid: true;
      readonly issues: readonly [];
    })
  | {
      readonly valid: false;
      readonly value: null;
      readonly formatted: null;
      readonly stateCode: null;
      readonly state: null;
      readonly issues: readonly TituloEleitorValidationIssue[];
    };
