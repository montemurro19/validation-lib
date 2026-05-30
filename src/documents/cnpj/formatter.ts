import { CNPJ_LENGTH } from './constants';

export function formatCnpjValue(cnpj: string): string {
  return `${cnpj.slice(0, 2)}.${cnpj.slice(2, 5)}.${cnpj.slice(5, 8)}/${cnpj.slice(8, 12)}-${cnpj.slice(12)}`;
}

export function formatCnpjPartialValue(cnpj: string): string {
  const value = cnpj.slice(0, CNPJ_LENGTH);

  if (value.length <= 2) {
    return value;
  }

  if (value.length <= 5) {
    return `${value.slice(0, 2)}.${value.slice(2)}`;
  }

  if (value.length <= 8) {
    return `${value.slice(0, 2)}.${value.slice(2, 5)}.${value.slice(5)}`;
  }

  if (value.length <= 12) {
    return `${value.slice(0, 2)}.${value.slice(2, 5)}.${value.slice(5, 8)}/${value.slice(8)}`;
  }

  return formatCnpjValue(value);
}
