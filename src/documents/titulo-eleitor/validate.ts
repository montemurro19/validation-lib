import { ValidationError } from '../../shared/errors/validation-error';
import { stringifyInput } from '../../shared/input';
import { hasValidTituloEleitorChecksum } from './checksum';
import {
  TITULO_ELEITOR_DIGITS_PATTERN,
  TITULO_ELEITOR_FORMATTED_PATTERN,
  TITULO_ELEITOR_LENGTH,
  TITULO_ELEITOR_REPEATED_DIGITS_PATTERN,
  TITULO_ELEITOR_STATES,
} from './constants';
import { formatTituloEleitorValue } from './formatter';
import { createTituloEleitorIssue } from './issues';
import { normalizeTituloEleitor } from './normalize';
import type {
  TituloEleitorParseResult,
  TituloEleitorState,
  TituloEleitorStateCode,
  TituloEleitorValidationIssue,
  TituloEleitorValidationIssueCode,
  TituloEleitorValidationOptions,
  TituloEleitorValidationResult,
} from './types';

export class TituloEleitorValidationError extends ValidationError<TituloEleitorValidationIssueCode> {
  readonly input: unknown;

  constructor(
    input: unknown,
    issues: readonly TituloEleitorValidationIssue[],
  ) {
    super('Invalid titulo de eleitor.', issues);
    this.name = 'TituloEleitorValidationError';
    this.input = input;
  }
}

export function validateTituloEleitor(
  value: unknown,
  options: TituloEleitorValidationOptions = {},
): TituloEleitorValidationResult {
  const input = stringifyInput(value).trim();

  if (input.length === 0) {
    return invalid(createTituloEleitorIssue('TITULO_ELEITOR_EMPTY'));
  }

  if (
    options.strict === true &&
    !TITULO_ELEITOR_DIGITS_PATTERN.test(input) &&
    !TITULO_ELEITOR_FORMATTED_PATTERN.test(input)
  ) {
    return invalid(
      createTituloEleitorIssue('TITULO_ELEITOR_INVALID_FORMAT', {
        expected: '000000000000 or 0000 0000 0000',
        received: input,
      }),
    );
  }

  const tituloEleitor = normalizeTituloEleitor(input);

  if (tituloEleitor.length !== TITULO_ELEITOR_LENGTH) {
    return invalid(
      createTituloEleitorIssue('TITULO_ELEITOR_INVALID_LENGTH', {
        expected: `${TITULO_ELEITOR_LENGTH} digits`,
        received: `${tituloEleitor.length} digits`,
      }),
    );
  }

  const stateCode = tituloEleitor.slice(8, 10);

  if (!isTituloEleitorStateCode(stateCode)) {
    return invalid(
      createTituloEleitorIssue('TITULO_ELEITOR_INVALID_STATE_CODE', {
        expected: '01 to 28',
        received: stateCode,
      }),
    );
  }

  const state = TITULO_ELEITOR_STATES[stateCode];

  if (TITULO_ELEITOR_REPEATED_DIGITS_PATTERN.test(tituloEleitor)) {
    return invalid(createTituloEleitorIssue('TITULO_ELEITOR_REPEATED_DIGITS'));
  }

  if (!hasValidTituloEleitorChecksum(tituloEleitor)) {
    return invalid(createTituloEleitorIssue('TITULO_ELEITOR_INVALID_CHECKSUM'));
  }

  return {
    valid: true,
    value: tituloEleitor,
    formatted: formatTituloEleitorValue(tituloEleitor),
    stateCode,
    state,
    issues: [],
  };
}

export function isValidTituloEleitor(
  value: unknown,
  options: TituloEleitorValidationOptions = {},
): boolean {
  return validateTituloEleitor(value, options).valid;
}

export function parseTituloEleitor(
  value: unknown,
  options: TituloEleitorValidationOptions = {},
): TituloEleitorParseResult {
  const result = validateTituloEleitor(value, options);

  if (!result.valid) {
    throw new TituloEleitorValidationError(value, result.issues);
  }

  return {
    value: result.value,
    formatted: result.formatted,
    stateCode: result.stateCode,
    state: result.state,
  };
}

export function assertValidTituloEleitor(
  value: unknown,
  options: TituloEleitorValidationOptions = {},
): void {
  parseTituloEleitor(value, options);
}

export function getTituloEleitorState(
  stateCode: string,
): TituloEleitorState | null {
  if (isTituloEleitorStateCode(stateCode)) {
    return TITULO_ELEITOR_STATES[stateCode];
  }

  return null;
}

function isTituloEleitorStateCode(
  stateCode: string,
): stateCode is TituloEleitorStateCode {
  return Object.hasOwn(TITULO_ELEITOR_STATES, stateCode);
}

function invalid(
  issue: TituloEleitorValidationIssue,
): TituloEleitorValidationResult {
  return {
    valid: false,
    value: null,
    formatted: null,
    stateCode: null,
    state: null,
    issues: [issue],
  };
}
