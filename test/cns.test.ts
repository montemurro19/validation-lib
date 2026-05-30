import { describe, expect, it } from 'vitest';

import {
  CartaoSusValidationError,
  CnsValidationError,
  assertValidCartaoSus,
  assertValidCns,
  formatCartaoSus,
  formatCartaoSusPartial,
  formatCns,
  formatCnsPartial,
  getCartaoSusModel,
  getCnsModel,
  isFormattedCartaoSus,
  isFormattedCns,
  isValidCartaoSus,
  isValidCns,
  normalizeCartaoSus,
  normalizeCns,
  parseCartaoSus,
  parseCns,
  validateCartaoSus,
  validateCns,
} from '../src/cns';

describe('CNS / Cartao SUS utilities', () => {
  it('normalizes CNS-like values', () => {
    expect(normalizeCns('120 6447 6891 0004')).toBe('120644768910004');
    expect(normalizeCns('cns: 120 6447 6891 0004')).toBe('120644768910004');
    expect(normalizeCns(null)).toBe('');
    expect(normalizeCns(undefined)).toBe('');
  });

  it('exposes Cartao SUS normalization alias', () => {
    expect(normalizeCartaoSus('120 6447 6891 0004')).toBe('120644768910004');
  });

  it('validates definitive CNS values', () => {
    expect(validateCns('120 6447 6891 0004')).toEqual({
      valid: true,
      value: '120644768910004',
      formatted: '120 6447 6891 0004',
      model: 'definitive',
      issues: [],
    });
    expect(validateCns('100000000060018')).toEqual({
      valid: true,
      value: '100000000060018',
      formatted: '100 0000 0006 0018',
      model: 'definitive',
      issues: [],
    });
    expect(isValidCns('209851226200000')).toBe(true);
  });

  it('validates provisional CNS values', () => {
    expect(validateCns('700 0000 0000 0005')).toEqual({
      valid: true,
      value: '700000000000005',
      formatted: '700 0000 0000 0005',
      model: 'provisional',
      issues: [],
    });
    expect(isValidCns('812345678901232')).toBe(true);
    expect(isValidCns('912345678901239')).toBe(true);
  });

  it('exposes Cartao SUS validation aliases', () => {
    expect(validateCartaoSus('120644768910004')).toMatchObject({
      valid: true,
      model: 'definitive',
    });
    expect(isValidCartaoSus('700000000000005')).toBe(true);
  });

  it('rejects invalid CNS values with stable issue codes', () => {
    expect(validateCns('').issues[0]?.code).toBe('CNS_EMPTY');
    expect(validateCns('123').issues[0]?.code).toBe('CNS_INVALID_LENGTH');
    expect(validateCns('000000000000000').issues[0]?.code).toBe(
      'CNS_REPEATED_DIGITS',
    );
    expect(validateCns('300000000000006').issues[0]?.code).toBe(
      'CNS_INVALID_START_DIGIT',
    );
    expect(validateCns('120644768910005').issues[0]?.code).toBe(
      'CNS_INVALID_CHECKSUM',
    );
    expect(validateCns('700000000000006').issues[0]?.code).toBe(
      'CNS_INVALID_CHECKSUM',
    );
  });

  it('supports strict format validation', () => {
    expect(isValidCns('cns: 120 6447 6891 0004')).toBe(true);
    expect(validateCns('cns: 120 6447 6891 0004', { strict: true })).toMatchObject({
      valid: false,
      issues: [{ code: 'CNS_INVALID_FORMAT' }],
    });
    expect(validateCns('120 6447 6891 0004', { strict: true })).toMatchObject({
      valid: true,
      value: '120644768910004',
    });
  });

  it('parses valid CNS values', () => {
    expect(parseCns('120644768910004')).toEqual({
      value: '120644768910004',
      formatted: '120 6447 6891 0004',
      model: 'definitive',
    });
    expect(parseCns('700000000000005')).toEqual({
      value: '700000000000005',
      formatted: '700 0000 0000 0005',
      model: 'provisional',
    });
  });

  it('exposes Cartao SUS parsing alias', () => {
    expect(parseCartaoSus('120644768910004')).toEqual(
      parseCns('120644768910004'),
    );
  });

  it('throws a typed error when parsing or asserting invalid CNS values', () => {
    expect(() => parseCns('120644768910005')).toThrow(CnsValidationError);
    expect(() => assertValidCns('120644768910005')).toThrow(CnsValidationError);
    expect(() => parseCartaoSus('120644768910005')).toThrow(
      CartaoSusValidationError,
    );
    expect(() => assertValidCartaoSus('120644768910005')).toThrow(
      CartaoSusValidationError,
    );
  });

  it('formats 15-digit CNS values without requiring a valid checksum by default', () => {
    expect(formatCns('120644768910004')).toBe('120 6447 6891 0004');
    expect(formatCns('120644768910005')).toBe('120 6447 6891 0005');
    expect(formatCartaoSus('700000000000005')).toBe('700 0000 0000 0005');
  });

  it('can validate before formatting', () => {
    expect(formatCns('120644768910004', { validate: true })).toBe(
      '120 6447 6891 0004',
    );
    expect(() => formatCns('120644768910005', { validate: true })).toThrow(
      CnsValidationError,
    );
  });

  it('throws a typed error when formatting structurally invalid CNS values', () => {
    expect(() => formatCns('123')).toThrow(CnsValidationError);
    expect(() => formatCns('300000000000006')).toThrow(CnsValidationError);
  });

  it('formats partial input for masks', () => {
    expect(formatCnsPartial('1')).toBe('1');
    expect(formatCnsPartial('1234')).toBe('123 4');
    expect(formatCnsPartial('12345678')).toBe('123 4567 8');
    expect(formatCnsPartial('123456789012')).toBe('123 4567 8901 2');
    expect(formatCnsPartial('1234567890123456')).toBe('123 4567 8901 2345');
    expect(formatCartaoSusPartial('700000000000005')).toBe('700 0000 0000 0005');
  });

  it('checks whether a CNS is already formatted', () => {
    expect(isFormattedCns('120 6447 6891 0004')).toBe(true);
    expect(isFormattedCartaoSus('700 0000 0000 0005')).toBe(true);
    expect(isFormattedCns('120644768910004')).toBe(false);
    expect(isFormattedCns(null)).toBe(false);
  });

  it('detects CNS model from start digit', () => {
    expect(getCnsModel('120644768910004')).toBe('definitive');
    expect(getCnsModel('700000000000005')).toBe('provisional');
    expect(getCnsModel('300000000000006')).toBe(null);
    expect(getCartaoSusModel('900000000000008')).toBe('provisional');
  });
});
