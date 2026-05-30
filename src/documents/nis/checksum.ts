import { NIS_BASE_LENGTH, NIS_CHECK_DIGIT_WEIGHTS } from './constants';

export function hasValidNisChecksum(nis: string): boolean {
  const base = nis.slice(0, NIS_BASE_LENGTH);
  const checkDigit = calculateNisCheckDigit(base);

  return nis.endsWith(String(checkDigit));
}

function calculateNisCheckDigit(base: string): number {
  let sum = 0;

  for (let index = 0; index < NIS_CHECK_DIGIT_WEIGHTS.length; index += 1) {
    sum +=
      Number.parseInt(base.charAt(index), 10) *
      Number(NIS_CHECK_DIGIT_WEIGHTS[index]);
  }

  const checkDigit = 11 - (sum % 11);

  return checkDigit === 10 || checkDigit === 11 ? 0 : checkDigit;
}
