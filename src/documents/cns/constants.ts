export const CNS_LENGTH = 15;
export const CNS_DEFINITIVE_BASE_LENGTH = 11;
export const CNS_CHECK_DIGITS_LENGTH = 1;
export const CNS_DIGITS_PATTERN = /^\d{15}$/;
export const CNS_FORMATTED_PATTERN = /^\d{3} \d{4} \d{4} \d{4}$/;
export const CNS_REPEATED_DIGITS_PATTERN = /^(\d)\1{14}$/;
export const CNS_DEFINITIVE_START_DIGITS = ['1', '2'] as const;
export const CNS_PROVISIONAL_START_DIGITS = ['7', '8', '9'] as const;
export const CNS_ALLOWED_START_DIGITS = [
  ...CNS_DEFINITIVE_START_DIGITS,
  ...CNS_PROVISIONAL_START_DIGITS,
] as const;
export const CNS_FULL_WEIGHTS = [
  15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1,
] as const;
export const CNS_DEFINITIVE_WEIGHTS = [
  15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5,
] as const;
