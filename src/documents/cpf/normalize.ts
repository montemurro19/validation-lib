import { stringifyInput } from '../../shared/input';

export function normalizeCpf(value: unknown): string {
  return stringifyInput(value).replace(/\D/g, '');
}
