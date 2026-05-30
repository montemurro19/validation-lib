import { stringifyInput } from '../../shared/input';

export function normalizeNis(value: unknown): string {
  return stringifyInput(value).replace(/\D/g, '');
}
