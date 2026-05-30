export const CNPJ_LENGTH = 14;
export const CNPJ_BASE_LENGTH = 12;
export const CNPJ_CHECK_DIGITS_LENGTH = 2;
export const CNPJ_DIGITS_PATTERN = /^\d{14}$/;
export const CNPJ_NORMALIZED_PATTERN = /^[A-Z0-9]{12}\d{2}$/;
export const CNPJ_FORMATTED_PATTERN = /^[A-Z0-9]{2}\.[A-Z0-9]{3}\.[A-Z0-9]{3}\/[A-Z0-9]{4}-\d{2}$/;
export const CNPJ_UNFORMATTED_PATTERN = /^[A-Z0-9]{12}\d{2}$/;
export const CNPJ_REPEATED_DIGITS_PATTERN = /^(\d)\1{13}$/;
export const CNPJ_FIRST_CHECK_DIGIT_WEIGHTS = [
  5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
] as const;
export const CNPJ_SECOND_CHECK_DIGIT_WEIGHTS = [
  6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
] as const;
