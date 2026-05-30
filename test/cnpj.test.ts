import { describe, expect, it } from 'vitest';

import {
  CnpjValidationError,
  assertValidCnpj,
  formatCnpj,
  formatCnpjPartial,
  isFormattedCnpj,
  isValidCnpj,
  normalizeCnpj,
  parseCnpj,
  validateCnpj,
} from '../src/cnpj';

describe('CNPJ utilities', () => {
  it('normalizes numeric and alphanumeric CNPJ-like values', () => {
    expect(normalizeCnpj('04.252.011/0001-10')).toBe('04252011000110');
    expect(normalizeCnpj('12.abc.345/01de-35')).toBe('12ABC34501DE35');
    expect(normalizeCnpj(null)).toBe('');
    expect(normalizeCnpj(undefined)).toBe('');
  });

  it('validates old numeric CNPJ values', () => {
    expect(validateCnpj('04.252.011/0001-10')).toEqual({
      valid: true,
      value: '04252011000110',
      formatted: '04.252.011/0001-10',
      model: 'numeric',
      issues: [],
    });
    expect(isValidCnpj('11.444.777/0001-61')).toBe(true);
  });

  it('validates new alphanumeric CNPJ values', () => {
    expect(validateCnpj('12.ABC.345/01DE-35')).toEqual({
      valid: true,
      value: '12ABC34501DE35',
      formatted: '12.ABC.345/01DE-35',
      model: 'alphanumeric',
      issues: [],
    });
    expect(isValidCnpj('12ABC34501DE35')).toBe(true);
  });

  it('rejects invalid CNPJ values with stable issue codes', () => {
    expect(validateCnpj('').issues[0]?.code).toBe('CNPJ_EMPTY');
    expect(validateCnpj('123').issues[0]?.code).toBe('CNPJ_INVALID_LENGTH');
    expect(validateCnpj('00.000.000/0000-00').issues[0]?.code).toBe(
      'CNPJ_REPEATED_DIGITS',
    );
    expect(validateCnpj('04.252.011/0001-11').issues[0]?.code).toBe(
      'CNPJ_INVALID_CHECKSUM',
    );
    expect(validateCnpj('12.ABC.345/01DE-AA').issues[0]?.code).toBe(
      'CNPJ_INVALID_CHARACTERS',
    );
  });

  it('supports strict format validation', () => {
    expect(isValidCnpj('12.abc.345/01de-35')).toBe(true);
    expect(validateCnpj('12.abc.345/01de-35', { strict: true })).toMatchObject({
      valid: false,
      issues: [{ code: 'CNPJ_INVALID_FORMAT' }],
    });
    expect(validateCnpj('12.ABC.345/01DE-35', { strict: true })).toMatchObject({
      valid: true,
      value: '12ABC34501DE35',
    });
  });

  it('parses valid numeric and alphanumeric CNPJ values', () => {
    expect(parseCnpj('04.252.011/0001-10')).toEqual({
      value: '04252011000110',
      formatted: '04.252.011/0001-10',
      model: 'numeric',
    });
    expect(parseCnpj('12ABC34501DE35')).toEqual({
      value: '12ABC34501DE35',
      formatted: '12.ABC.345/01DE-35',
      model: 'alphanumeric',
    });
  });

  it('throws a typed error when parsing or asserting invalid CNPJ values', () => {
    expect(() => parseCnpj('04.252.011/0001-11')).toThrow(CnpjValidationError);
    expect(() => assertValidCnpj('04.252.011/0001-11')).toThrow(
      CnpjValidationError,
    );
  });

  it('formats CNPJ values without requiring a valid checksum by default', () => {
    expect(formatCnpj('04252011000110')).toBe('04.252.011/0001-10');
    expect(formatCnpj('12abc34501de35')).toBe('12.ABC.345/01DE-35');
    expect(formatCnpj('12ABC34501DE00')).toBe('12.ABC.345/01DE-00');
  });

  it('can validate before formatting', () => {
    expect(formatCnpj('12ABC34501DE35', { validate: true })).toBe(
      '12.ABC.345/01DE-35',
    );
    expect(() => formatCnpj('12ABC34501DE00', { validate: true })).toThrow(
      CnpjValidationError,
    );
  });

  it('throws a typed error when formatting structurally invalid CNPJ values', () => {
    expect(() => formatCnpj('123')).toThrow(CnpjValidationError);
    expect(() => formatCnpj('12ABC34501DEAA')).toThrow(CnpjValidationError);
  });

  it('formats partial input for masks', () => {
    expect(formatCnpjPartial('1')).toBe('1');
    expect(formatCnpjPartial('123')).toBe('12.3');
    expect(formatCnpjPartial('123456')).toBe('12.345.6');
    expect(formatCnpjPartial('123456789')).toBe('12.345.678/9');
    expect(formatCnpjPartial('12abc34501de3')).toBe('12.ABC.345/01DE-3');
    expect(formatCnpjPartial('12abc34501de3500')).toBe('12.ABC.345/01DE-35');
  });

  it('checks whether a CNPJ is already formatted', () => {
    expect(isFormattedCnpj('04.252.011/0001-10')).toBe(true);
    expect(isFormattedCnpj('12.ABC.345/01DE-35')).toBe(true);
    expect(isFormattedCnpj('12.abc.345/01de-35')).toBe(false);
    expect(isFormattedCnpj('12ABC34501DE35')).toBe(false);
    expect(isFormattedCnpj(null)).toBe(false);
  });
});
