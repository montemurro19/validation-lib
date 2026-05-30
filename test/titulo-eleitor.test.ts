import { describe, expect, it } from 'vitest';

import {
  TituloEleitorValidationError,
  assertValidTituloEleitor,
  formatTituloEleitor,
  formatTituloEleitorPartial,
  getTituloEleitorState,
  isFormattedTituloEleitor,
  isValidTituloEleitor,
  normalizeTituloEleitor,
  parseTituloEleitor,
  validateTituloEleitor,
} from '../src/titulo-eleitor';

describe('Titulo de Eleitor utilities', () => {
  it('normalizes titulo de eleitor-like values', () => {
    expect(normalizeTituloEleitor('0798 1719 0302')).toBe('079817190302');
    expect(normalizeTituloEleitor('titulo: 0798 1719 0302')).toBe(
      '079817190302',
    );
    expect(normalizeTituloEleitor(null)).toBe('');
    expect(normalizeTituloEleitor(undefined)).toBe('');
  });

  it('validates titulo de eleitor check digits and state code', () => {
    expect(validateTituloEleitor('0798 1719 0302')).toEqual({
      valid: true,
      value: '079817190302',
      formatted: '0798 1719 0302',
      stateCode: '03',
      state: 'RJ',
      issues: [],
    });
    expect(validateTituloEleitor('123456782895')).toEqual({
      valid: true,
      value: '123456782895',
      formatted: '1234 5678 2895',
      stateCode: '28',
      state: 'ZZ',
      issues: [],
    });
    expect(isValidTituloEleitor('132509520302')).toBe(true);
  });

  it('rejects invalid titulo de eleitor values with stable issue codes', () => {
    expect(validateTituloEleitor('').issues[0]?.code).toBe(
      'TITULO_ELEITOR_EMPTY',
    );
    expect(validateTituloEleitor('123').issues[0]?.code).toBe(
      'TITULO_ELEITOR_INVALID_LENGTH',
    );
    expect(validateTituloEleitor('079817190002').issues[0]?.code).toBe(
      'TITULO_ELEITOR_INVALID_STATE_CODE',
    );
    expect(validateTituloEleitor('111111111111').issues[0]?.code).toBe(
      'TITULO_ELEITOR_REPEATED_DIGITS',
    );
    expect(validateTituloEleitor('079817190303').issues[0]?.code).toBe(
      'TITULO_ELEITOR_INVALID_CHECKSUM',
    );
  });

  it('supports strict format validation', () => {
    expect(isValidTituloEleitor('titulo: 0798 1719 0302')).toBe(true);
    expect(
      validateTituloEleitor('titulo: 0798 1719 0302', { strict: true }),
    ).toMatchObject({
      valid: false,
      issues: [{ code: 'TITULO_ELEITOR_INVALID_FORMAT' }],
    });
    expect(validateTituloEleitor('0798 1719 0302', { strict: true })).toMatchObject({
      valid: true,
      value: '079817190302',
    });
  });

  it('parses valid titulo de eleitor values', () => {
    expect(parseTituloEleitor('079817190302')).toEqual({
      value: '079817190302',
      formatted: '0798 1719 0302',
      stateCode: '03',
      state: 'RJ',
    });
  });

  it('throws a typed error when parsing or asserting invalid values', () => {
    expect(() => parseTituloEleitor('079817190303')).toThrow(
      TituloEleitorValidationError,
    );
    expect(() => assertValidTituloEleitor('079817190303')).toThrow(
      TituloEleitorValidationError,
    );
  });

  it('formats 12-digit values without requiring a valid checksum by default', () => {
    expect(formatTituloEleitor('079817190302')).toBe('0798 1719 0302');
    expect(formatTituloEleitor('079817190303')).toBe('0798 1719 0303');
  });

  it('can validate before formatting', () => {
    expect(formatTituloEleitor('079817190302', { validate: true })).toBe(
      '0798 1719 0302',
    );
    expect(() =>
      formatTituloEleitor('079817190303', { validate: true }),
    ).toThrow(TituloEleitorValidationError);
  });

  it('throws a typed error when formatting structurally invalid values', () => {
    expect(() => formatTituloEleitor('123')).toThrow(
      TituloEleitorValidationError,
    );
    expect(() => formatTituloEleitor('079817190002')).toThrow(
      TituloEleitorValidationError,
    );
  });

  it('formats partial input for masks', () => {
    expect(formatTituloEleitorPartial('1')).toBe('1');
    expect(formatTituloEleitorPartial('12345')).toBe('1234 5');
    expect(formatTituloEleitorPartial('123456789')).toBe('1234 5678 9');
    expect(formatTituloEleitorPartial('1234567890123')).toBe(
      '1234 5678 9012',
    );
  });

  it('checks whether a titulo de eleitor is already formatted', () => {
    expect(isFormattedTituloEleitor('0798 1719 0302')).toBe(true);
    expect(isFormattedTituloEleitor('079817190302')).toBe(false);
    expect(isFormattedTituloEleitor(null)).toBe(false);
  });

  it('looks up electoral state codes', () => {
    expect(getTituloEleitorState('01')).toBe('SP');
    expect(getTituloEleitorState('28')).toBe('ZZ');
    expect(getTituloEleitorState('00')).toBe(null);
  });
});
