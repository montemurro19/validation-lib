export const TITULO_ELEITOR_LENGTH = 12;
export const TITULO_ELEITOR_SEQUENCE_LENGTH = 8;
export const TITULO_ELEITOR_STATE_CODE_LENGTH = 2;
export const TITULO_ELEITOR_CHECK_DIGITS_LENGTH = 2;
export const TITULO_ELEITOR_DIGITS_PATTERN = /^\d{12}$/;
export const TITULO_ELEITOR_FORMATTED_PATTERN = /^\d{4} \d{4} \d{4}$/;
export const TITULO_ELEITOR_REPEATED_DIGITS_PATTERN = /^(\d)\1{11}$/;
export const TITULO_ELEITOR_FIRST_CHECK_DIGIT_WEIGHTS = [
  2, 3, 4, 5, 6, 7, 8, 9,
] as const;
export const TITULO_ELEITOR_SECOND_CHECK_DIGIT_WEIGHTS = [7, 8, 9] as const;

export const TITULO_ELEITOR_STATES = {
  '01': 'SP',
  '02': 'MG',
  '03': 'RJ',
  '04': 'RS',
  '05': 'BA',
  '06': 'PR',
  '07': 'CE',
  '08': 'PE',
  '09': 'SC',
  '10': 'GO',
  '11': 'MA',
  '12': 'PB',
  '13': 'PA',
  '14': 'ES',
  '15': 'PI',
  '16': 'RN',
  '17': 'AL',
  '18': 'MT',
  '19': 'MS',
  '20': 'DF',
  '21': 'SE',
  '22': 'AM',
  '23': 'RO',
  '24': 'AC',
  '25': 'AP',
  '26': 'RR',
  '27': 'TO',
  '28': 'ZZ',
} as const;
