export const NIS_LENGTH = 11;
export const NIS_BASE_LENGTH = 10;
export const NIS_CHECK_DIGITS_LENGTH = 1;
export const NIS_DIGITS_PATTERN = /^\d{11}$/;
export const NIS_FORMATTED_PATTERN = /^\d{3}\.\d{5}\.\d{2}-\d$/;
export const NIS_REPEATED_DIGITS_PATTERN = /^(\d)\1{10}$/;
export const NIS_CHECK_DIGIT_WEIGHTS = [
  3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
] as const;
