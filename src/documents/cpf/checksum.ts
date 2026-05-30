export function hasValidCpfChecksum(cpf: string): boolean {
  const digits = cpf.split('').map((digit) => Number.parseInt(digit, 10));
  const firstCheckDigit = calculateCpfCheckDigit(digits.slice(0, 9), 10);
  const secondCheckDigit = calculateCpfCheckDigit(digits.slice(0, 10), 11);

  return digits[9] === firstCheckDigit && digits[10] === secondCheckDigit;
}

function calculateCpfCheckDigit(
  digits: readonly number[],
  initialWeight: number,
): number {
  const sum = digits.reduce(
    (total, digit, index) => total + digit * (initialWeight - index),
    0,
  );
  const remainder = sum % 11;

  return remainder < 2 ? 0 : 11 - remainder;
}
