import { TITULO_ELEITOR_LENGTH } from './constants';

export function formatTituloEleitorValue(tituloEleitor: string): string {
  return `${tituloEleitor.slice(0, 4)} ${tituloEleitor.slice(4, 8)} ${tituloEleitor.slice(8)}`;
}

export function formatTituloEleitorPartialValue(
  tituloEleitor: string,
): string {
  const value = tituloEleitor.slice(0, TITULO_ELEITOR_LENGTH);

  if (value.length <= 4) {
    return value;
  }

  if (value.length <= 8) {
    return `${value.slice(0, 4)} ${value.slice(4)}`;
  }

  return formatTituloEleitorValue(value);
}
