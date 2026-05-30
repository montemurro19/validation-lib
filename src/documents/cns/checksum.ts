import {
  CNS_DEFINITIVE_BASE_LENGTH,
  CNS_DEFINITIVE_WEIGHTS,
  CNS_FULL_WEIGHTS,
} from './constants';

export function hasValidDefinitiveCnsChecksum(cns: string): boolean {
  const base = cns.slice(0, CNS_DEFINITIVE_BASE_LENGTH);
  let sum = calculateWeightedSum(base, CNS_DEFINITIVE_WEIGHTS);
  let checkDigit = 11 - (sum % 11);

  if (checkDigit === 11) {
    checkDigit = 0;
  }

  if (checkDigit === 10) {
    sum += 2;
    checkDigit = 11 - (sum % 11);

    return cns === `${base}001${checkDigit}`;
  }

  return cns === `${base}000${checkDigit}`;
}

export function hasValidProvisionalCnsChecksum(cns: string): boolean {
  return calculateWeightedSum(cns, CNS_FULL_WEIGHTS) % 11 === 0;
}

function calculateWeightedSum(value: string, weights: readonly number[]): number {
  let sum = 0;

  for (let index = 0; index < weights.length; index += 1) {
    sum += Number.parseInt(value.charAt(index), 10) * Number(weights[index]);
  }

  return sum;
}
