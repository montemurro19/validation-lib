import { describe, expect, it } from 'vitest';

import {
  NisValidationError,
  assertValidNis,
  formatNis,
  formatNisPartial,
  formatNit,
  formatPasep,
  formatPis,
  isFormattedNis,
  isFormattedNit,
  isFormattedPasep,
  isFormattedPis,
  isValidNis,
  isValidNit,
  isValidPasep,
  isValidPis,
  normalizeNis,
  normalizeNit,
  normalizePasep,
  normalizePis,
  parseNis,
  parseNit,
  parsePasep,
  parsePis,
  validateNis,
  validateNit,
  validatePasep,
  validatePis,
} from '../src/nis';

describe('NIS/PIS/PASEP/NIT utilities', () => {
  it('normalizes NIS-like values', () => {
    expect(normalizeNis('120.64476.89-1')).toBe('12064476891');
    expect(normalizeNis('nis: 120.64476.89-1')).toBe('12064476891');
    expect(normalizeNis(null)).toBe('');
    expect(normalizeNis(undefined)).toBe('');
  });

  it('exposes PIS, PASEP and NIT normalization aliases', () => {
    expect(normalizePis('120.64476.89-1')).toBe('12064476891');
    expect(normalizePasep('120.64476.89-1')).toBe('12064476891');
    expect(normalizeNit('120.64476.89-1')).toBe('12064476891');
  });

  it('validates NIS check digits and returns a structured result', () => {
    expect(validateNis('120.64476.89-1')).toEqual({
      valid: true,
      value: '12064476891',
      formatted: '120.64476.89-1',
      issues: [],
    });
    expect(validateNis('20985122620')).toEqual({
      valid: true,
      value: '20985122620',
      formatted: '209.85122.62-0',
      issues: [],
    });
    expect(isValidNis('12064476891')).toBe(true);
  });

  it('exposes PIS, PASEP and NIT validation aliases', () => {
    expect(validatePis('12064476891')).toMatchObject({ valid: true });
    expect(validatePasep('12064476891')).toMatchObject({ valid: true });
    expect(validateNit('12064476891')).toMatchObject({ valid: true });
    expect(isValidPis('12064476891')).toBe(true);
    expect(isValidPasep('12064476891')).toBe(true);
    expect(isValidNit('12064476891')).toBe(true);
  });

  it('rejects invalid NIS values with stable issue codes', () => {
    expect(validateNis('').issues[0]?.code).toBe('NIS_EMPTY');
    expect(validateNis('123').issues[0]?.code).toBe('NIS_INVALID_LENGTH');
    expect(validateNis('111.11111.11-1').issues[0]?.code).toBe(
      'NIS_REPEATED_DIGITS',
    );
    expect(validateNis('120.64476.89-2').issues[0]?.code).toBe(
      'NIS_INVALID_CHECKSUM',
    );
  });

  it('supports strict format validation', () => {
    expect(isValidNis('nis: 120.64476.89-1')).toBe(true);
    expect(validateNis('nis: 120.64476.89-1', { strict: true })).toMatchObject({
      valid: false,
      issues: [{ code: 'NIS_INVALID_FORMAT' }],
    });
    expect(validateNis('120.64476.89-1', { strict: true })).toMatchObject({
      valid: true,
      value: '12064476891',
    });
  });

  it('parses valid NIS values', () => {
    expect(parseNis('12064476891')).toEqual({
      value: '12064476891',
      formatted: '120.64476.89-1',
    });
  });

  it('exposes PIS, PASEP and NIT parsing aliases', () => {
    expect(parsePis('12064476891')).toEqual(parseNis('12064476891'));
    expect(parsePasep('12064476891')).toEqual(parseNis('12064476891'));
    expect(parseNit('12064476891')).toEqual(parseNis('12064476891'));
  });

  it('throws a typed error when parsing or asserting invalid NIS values', () => {
    expect(() => parseNis('120.64476.89-2')).toThrow(NisValidationError);
    expect(() => assertValidNis('120.64476.89-2')).toThrow(NisValidationError);
  });

  it('formats 11-digit NIS values without requiring a valid checksum by default', () => {
    expect(formatNis('12064476891')).toBe('120.64476.89-1');
    expect(formatNis('12345678901')).toBe('123.45678.90-1');
  });

  it('exposes PIS, PASEP and NIT formatting aliases', () => {
    expect(formatPis('12064476891')).toBe('120.64476.89-1');
    expect(formatPasep('12064476891')).toBe('120.64476.89-1');
    expect(formatNit('12064476891')).toBe('120.64476.89-1');
  });

  it('can validate before formatting', () => {
    expect(formatNis('12064476891', { validate: true })).toBe(
      '120.64476.89-1',
    );
    expect(() => formatNis('12345678901', { validate: true })).toThrow(
      NisValidationError,
    );
  });

  it('throws a typed error when formatting values without exactly 11 digits', () => {
    expect(() => formatNis('123')).toThrow(NisValidationError);
    expect(() => formatNis('123456789012')).toThrow(NisValidationError);
  });

  it('formats partial input for masks', () => {
    expect(formatNisPartial('1')).toBe('1');
    expect(formatNisPartial('1234')).toBe('123.4');
    expect(formatNisPartial('123456789')).toBe('123.45678.9');
    expect(formatNisPartial('1234567890')).toBe('123.45678.90');
    expect(formatNisPartial('123456789012')).toBe('123.45678.90-1');
  });

  it('checks whether a NIS is already formatted', () => {
    expect(isFormattedNis('120.64476.89-1')).toBe(true);
    expect(isFormattedPis('120.64476.89-1')).toBe(true);
    expect(isFormattedPasep('120.64476.89-1')).toBe(true);
    expect(isFormattedNit('120.64476.89-1')).toBe(true);
    expect(isFormattedNis('12064476891')).toBe(false);
    expect(isFormattedNis(null)).toBe(false);
  });
});
