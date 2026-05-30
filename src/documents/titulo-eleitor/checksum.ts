import {
  TITULO_ELEITOR_FIRST_CHECK_DIGIT_WEIGHTS,
  TITULO_ELEITOR_SECOND_CHECK_DIGIT_WEIGHTS,
  TITULO_ELEITOR_SEQUENCE_LENGTH,
} from './constants';

export function hasValidTituloEleitorChecksum(
  tituloEleitor: string,
): boolean {
  const sequence = tituloEleitor.slice(0, TITULO_ELEITOR_SEQUENCE_LENGTH);
  const stateCode = tituloEleitor.slice(8, 10);
  const firstCheckDigit = calculateTituloEleitorCheckDigit(
    sequence,
    TITULO_ELEITOR_FIRST_CHECK_DIGIT_WEIGHTS,
  );
  const secondCheckDigit = calculateTituloEleitorCheckDigit(
    `${stateCode}${firstCheckDigit}`,
    TITULO_ELEITOR_SECOND_CHECK_DIGIT_WEIGHTS,
  );

  return tituloEleitor.endsWith(`${firstCheckDigit}${secondCheckDigit}`);
}

function calculateTituloEleitorCheckDigit(
  value: string,
  weights: readonly number[],
): number {
  let sum = 0;

  for (let index = 0; index < weights.length; index += 1) {
    sum += Number.parseInt(value.charAt(index), 10) * Number(weights[index]);
  }

  const remainder = sum % 11;

  return remainder === 10 ? 0 : remainder;
}
