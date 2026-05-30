import { stringifyInput } from '../../shared/input';

export function normalizeTituloEleitor(value: unknown): string {
  return stringifyInput(value).replace(/\D/g, '');
}
