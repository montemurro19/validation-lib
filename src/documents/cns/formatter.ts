import { CNS_LENGTH } from './constants';

export function formatCnsValue(cns: string): string {
  return `${cns.slice(0, 3)} ${cns.slice(3, 7)} ${cns.slice(7, 11)} ${cns.slice(11)}`;
}

export function formatCnsPartialValue(cns: string): string {
  const value = cns.slice(0, CNS_LENGTH);

  if (value.length <= 3) {
    return value;
  }

  if (value.length <= 7) {
    return `${value.slice(0, 3)} ${value.slice(3)}`;
  }

  if (value.length <= 11) {
    return `${value.slice(0, 3)} ${value.slice(3, 7)} ${value.slice(7)}`;
  }

  return formatCnsValue(value);
}
