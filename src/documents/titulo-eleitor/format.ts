import {
  TituloEleitorValidationError,
  getTituloEleitorState,
  validateTituloEleitor,
} from './validate';
import {
  TITULO_ELEITOR_FORMATTED_PATTERN,
  TITULO_ELEITOR_LENGTH,
} from './constants';
import {
  formatTituloEleitorPartialValue,
  formatTituloEleitorValue,
} from './formatter';
import { createTituloEleitorIssue } from './issues';
import { normalizeTituloEleitor } from './normalize';
import type { TituloEleitorFormatOptions } from './types';

export function formatTituloEleitor(
  value: unknown,
  options: TituloEleitorFormatOptions = {},
): string {
  if (options.validate === true) {
    const result = validateTituloEleitor(value);

    if (!result.valid) {
      throw new TituloEleitorValidationError(value, result.issues);
    }

    return result.formatted;
  }

  const tituloEleitor = normalizeTituloEleitor(value);

  if (tituloEleitor.length !== TITULO_ELEITOR_LENGTH) {
    throw new TituloEleitorValidationError(value, [
      createTituloEleitorIssue('TITULO_ELEITOR_INVALID_LENGTH', {
        expected: `${TITULO_ELEITOR_LENGTH} digits`,
        received: `${tituloEleitor.length} digits`,
      }),
    ]);
  }

  const stateCode = tituloEleitor.slice(8, 10);

  if (getTituloEleitorState(stateCode) === null) {
    throw new TituloEleitorValidationError(value, [
      createTituloEleitorIssue('TITULO_ELEITOR_INVALID_STATE_CODE', {
        expected: '01 to 28',
        received: stateCode,
      }),
    ]);
  }

  return formatTituloEleitorValue(tituloEleitor);
}

export function formatTituloEleitorPartial(value: unknown): string {
  return formatTituloEleitorPartialValue(normalizeTituloEleitor(value));
}

export function isFormattedTituloEleitor(value: unknown): boolean {
  return (
    typeof value === 'string' && TITULO_ELEITOR_FORMATTED_PATTERN.test(value)
  );
}
