import { describe, expect, it } from 'vitest';

import {
  CpfValidationError,
  assertValidCpf,
  formatCpf,
  formatCpfPartial,
  isFormattedCpf,
  isValidCpf,
  normalizeCpf,
  parseCpf,
  validateCpf,
} from '../src/cpf';

describe('CPF utilities', () => {
  it('normalizes CPF-like values', () => {
    expect(normalizeCpf('529.982.247-25')).toBe('52998224725');
    expect(normalizeCpf(' cpf: 529.982.247-25 ')).toBe('52998224725');
    expect(normalizeCpf(null)).toBe('');
    expect(normalizeCpf(undefined)).toBe('');
  });

  it('validates check digits and returns a structured result', () => {
    expect(validateCpf('529.982.247-25')).toEqual({
      valid: true,
      value: '52998224725',
      formatted: '529.982.247-25',
      issues: [],
    });
    expect(isValidCpf('11144477735')).toBe(true);
  });

  it('rejects invalid CPF values with stable issue codes', () => {
    expect(validateCpf('').issues[0]?.code).toBe('CPF_EMPTY');
    expect(validateCpf('123').issues[0]?.code).toBe('CPF_INVALID_LENGTH');
    expect(validateCpf('111.111.111-11').issues[0]?.code).toBe(
      'CPF_REPEATED_DIGITS',
    );
    expect(validateCpf('529.982.247-24').issues[0]?.code).toBe(
      'CPF_INVALID_CHECKSUM',
    );
  });

  it('supports strict format validation', () => {
    expect(isValidCpf('cpf: 529.982.247-25')).toBe(true);
    expect(validateCpf('cpf: 529.982.247-25', { strict: true })).toMatchObject({
      valid: false,
      issues: [{ code: 'CPF_INVALID_FORMAT' }],
    });
  });

  it('parses valid CPF values', () => {
    expect(parseCpf('52998224725')).toEqual({
      value: '52998224725',
      formatted: '529.982.247-25',
    });
  });

  it('throws a typed error when parsing or asserting invalid CPF values', () => {
    expect(() => parseCpf('529.982.247-24')).toThrow(CpfValidationError);
    expect(() => assertValidCpf('529.982.247-24')).toThrow(CpfValidationError);
  });

  it('formats 11-digit CPF values without requiring a valid checksum by default', () => {
    expect(formatCpf('52998224725')).toBe('529.982.247-25');
    expect(formatCpf('12345678901')).toBe('123.456.789-01');
  });

  it('can validate before formatting', () => {
    expect(formatCpf('52998224725', { validate: true })).toBe('529.982.247-25');
    expect(() => formatCpf('12345678901', { validate: true })).toThrow(
      CpfValidationError,
    );
  });

  it('throws a typed error when formatting values without exactly 11 digits', () => {
    expect(() => formatCpf('123')).toThrow(CpfValidationError);
    expect(() => formatCpf('123456789012')).toThrow(CpfValidationError);
  });

  it('formats partial input for masks', () => {
    expect(formatCpfPartial('1')).toBe('1');
    expect(formatCpfPartial('1234')).toBe('123.4');
    expect(formatCpfPartial('1234567')).toBe('123.456.7');
    expect(formatCpfPartial('1234567890')).toBe('123.456.789-0');
    expect(formatCpfPartial('123456789012')).toBe('123.456.789-01');
  });

  it('checks whether a CPF is already formatted', () => {
    expect(isFormattedCpf('529.982.247-25')).toBe(true);
    expect(isFormattedCpf('52998224725')).toBe(false);
    expect(isFormattedCpf(null)).toBe(false);
  });
});
