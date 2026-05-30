import { stringifyInput } from '../../shared/input';

export function normalizeCns(value: unknown): string {
  return stringifyInput(value).replace(/\D/g, '');
}
