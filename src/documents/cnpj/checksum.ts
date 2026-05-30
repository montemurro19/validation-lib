import {
  CNPJ_BASE_LENGTH,
  CNPJ_FIRST_CHECK_DIGIT_WEIGHTS,
  CNPJ_SECOND_CHECK_DIGIT_WEIGHTS,
} from './constants';

export function hasValidCnpjChecksum(cnpj: string): boolean {
  const base = cnpj.slice(0, CNPJ_BASE_LENGTH);
  const firstCheckDigit = calculateCnpjCheckDigit(
    base,
    CNPJ_FIRST_CHECK_DIGIT_WEIGHTS,
  );
  const secondCheckDigit = calculateCnpjCheckDigit(
    `${base}${firstCheckDigit}`,
    CNPJ_SECOND_CHECK_DIGIT_WEIGHTS,
  );

  return cnpj.endsWith(`${firstCheckDigit}${secondCheckDigit}`);
}

function calculateCnpjCheckDigit(
  value: string,
  weights: readonly number[],
): number {
  let sum = 0;

  for (let index = 0; index < weights.length; index += 1) {
    sum += getCnpjCharacterValue(value.charAt(index)) * Number(weights[index]);
  }

  const remainder = sum % 11;

  return remainder < 2 ? 0 : 11 - remainder;
}

function getCnpjCharacterValue(character: string): number {
  return character.charCodeAt(0) - 48;
}
