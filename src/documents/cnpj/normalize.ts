import { stringifyInput } from '../../shared/input';

export function normalizeCnpj(value: unknown): string {
  return stringifyInput(value)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}
