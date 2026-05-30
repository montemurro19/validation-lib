import { NIS_LENGTH } from './constants';

export function formatNisValue(nis: string): string {
  return `${nis.slice(0, 3)}.${nis.slice(3, 8)}.${nis.slice(8, 10)}-${nis.slice(10)}`;
}

export function formatNisPartialValue(nis: string): string {
  const value = nis.slice(0, NIS_LENGTH);

  if (value.length <= 3) {
    return value;
  }

  if (value.length <= 8) {
    return `${value.slice(0, 3)}.${value.slice(3)}`;
  }

  if (value.length <= 10) {
    return `${value.slice(0, 3)}.${value.slice(3, 8)}.${value.slice(8)}`;
  }

  return formatNisValue(value);
}
