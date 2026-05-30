# Módulo PIS/PASEP/NIT/NIS

O módulo PIS/PASEP/NIT/NIS valida, interpreta, normaliza e formata o número de
identificação social usado em cadastros trabalhistas, previdenciários e sociais.

A API canônica usa o nome `NIS`. As funções de `PIS`, `PASEP` e `NIT` são
aliases da mesma implementação, porque a sequência numérica não identifica
sozinha o contexto de emissão.

O módulo valida apenas estrutura e dígito verificador. Ele não consulta bases da
Caixa, Banco do Brasil, INSS, CNIS, CadÚnico ou eSocial.

Referências:

- Manual de Orientação do eSocial, que trata o NIS como campo numérico de 11
  dígitos incluindo DV: https://www.gov.br/esocial/pt-br/documentacao-tecnica/manuais/mos-2-5.pdf
- Documentação técnica comunitária com cálculo do DV de NIS/PIS/PASEP/NIT:
  https://br-docs-1.gitbook.io/br-docs/documentacao/documentos/nis

Você pode importar pelo pacote principal, pelo entrypoint canônico ou pelos
entrypoints de alias:

```ts
import { isValidNis, isValidPis } from 'brazilian-docs-validator';
import { isValidNis, isValidPis } from 'brazilian-docs-validator/nis';
import { isValidPis } from 'brazilian-docs-validator/pis';
import { isValidPasep } from 'brazilian-docs-validator/pasep';
import { isValidNit } from 'brazilian-docs-validator/nit';
```

## Estrutura

O número tem 11 dígitos:

- 10 primeiros dígitos: base de identificação.
- Último dígito: dígito verificador.

O formato usado pela lib é `000.00000.00-0`.

## Dígito Verificador

O cálculo usa módulo 11:

- Multiplique os 10 primeiros dígitos pelos pesos `3,2,9,8,7,6,5,4,3,2`.
- Some os produtos.
- Calcule `11 - (soma % 11)`.
- Quando o resultado for `10` ou `11`, use `0`.

## API Canônica

- `normalizeNis(value)`
- `isValidNis(value, options?)`
- `validateNis(value, options?)`
- `parseNis(value, options?)`
- `assertValidNis(value, options?)`
- `formatNis(value, options?)`
- `formatNisPartial(value)`
- `isFormattedNis(value)`
- `NisValidationError`

## Aliases

PIS:

- `normalizePis`
- `isValidPis`
- `validatePis`
- `parsePis`
- `assertValidPis`
- `formatPis`
- `formatPisPartial`
- `isFormattedPis`
- `PisValidationError`

PASEP:

- `normalizePasep`
- `isValidPasep`
- `validatePasep`
- `parsePasep`
- `assertValidPasep`
- `formatPasep`
- `formatPasepPartial`
- `isFormattedPasep`
- `PasepValidationError`

NIT:

- `normalizeNit`
- `isValidNit`
- `validateNit`
- `parseNit`
- `assertValidNit`
- `formatNit`
- `formatNitPartial`
- `isFormattedNit`
- `NitValidationError`

## Normalização

`normalizeNis` retorna apenas os dígitos numéricos do valor recebido.

```ts
import { normalizeNis } from 'brazilian-docs-validator/nis';

normalizeNis('120.64476.89-1'); // '12064476891'
normalizeNis('nis: 120.64476.89-1'); // '12064476891'
normalizeNis(null); // ''
```

## Validação Booleana

`isValidNis` retorna apenas `true` ou `false`.

```ts
import { isValidNis, isValidPis } from 'brazilian-docs-validator/nis';

isValidNis('120.64476.89-1'); // true
isValidPis('120.64476.89-1'); // true
isValidNis('120.64476.89-2'); // false
```

Por padrão, caracteres não numéricos são removidos antes da validação.

```ts
isValidNis('nis: 120.64476.89-1'); // true
```

Para aceitar somente `00000000000` ou `000.00000.00-0`, use `strict`.

```ts
isValidNis('nis: 120.64476.89-1', { strict: true }); // false
isValidNis('120.64476.89-1', { strict: true }); // true
```

## Validação Detalhada

`validateNis` retorna um resultado estruturado.

```ts
import { validateNis } from 'brazilian-docs-validator/nis';

validateNis('120.64476.89-1');
// {
//   valid: true,
//   value: '12064476891',
//   formatted: '120.64476.89-1',
//   issues: []
// }
```

Resultado inválido:

```ts
validateNis('120.64476.89-2');
// {
//   valid: false,
//   value: null,
//   formatted: null,
//   issues: [
//     {
//       code: 'NIS_INVALID_CHECKSUM',
//       message: 'NIS check digit is invalid.'
//     }
//   ]
// }
```

## Códigos de Erro

- `NIS_EMPTY`: valor vazio, `null` ou `undefined`.
- `NIS_INVALID_FORMAT`: formato inválido quando `strict: true`.
- `NIS_INVALID_LENGTH`: valor não contém exatamente 11 dígitos.
- `NIS_REPEATED_DIGITS`: valor com o mesmo dígito repetido 11 vezes.
- `NIS_INVALID_CHECKSUM`: dígito verificador inválido.

## Parsing

`parseNis` retorna o valor normalizado e o valor formatado. Se o valor for
inválido, lança `NisValidationError`.

```ts
import { parseNis } from 'brazilian-docs-validator/nis';

parseNis('12064476891');
// {
//   value: '12064476891',
//   formatted: '120.64476.89-1'
// }
```

Os aliases retornam o mesmo resultado:

```ts
parsePis('12064476891');
parsePasep('12064476891');
parseNit('12064476891');
```

## Formatação

`formatNis` formata um valor com exatamente 11 dígitos.

```ts
import { formatNis, formatPis } from 'brazilian-docs-validator/nis';

formatNis('12064476891'); // '120.64476.89-1'
formatPis('12064476891'); // '120.64476.89-1'
```

Por padrão, `formatNis` valida apenas tamanho. Para validar o dígito verificador
antes de formatar, use `validate: true`.

```ts
formatNis('12345678901'); // '123.45678.90-1'
formatNis('12345678901', { validate: true }); // lança NisValidationError
```

## Máscara Parcial

`formatNisPartial` formata entradas incompletas, útil para máscaras de input.
Valores com mais de 11 dígitos são cortados.

```ts
import { formatNisPartial } from 'brazilian-docs-validator/nis';

formatNisPartial('1'); // '1'
formatNisPartial('1234'); // '123.4'
formatNisPartial('123456789'); // '123.45678.9'
formatNisPartial('123456789012'); // '123.45678.90-1'
```

## Checagem de Formato

`isFormattedNis` verifica apenas se o valor está no formato `000.00000.00-0`.
Ela não valida o dígito verificador.

```ts
import { isFormattedNis } from 'brazilian-docs-validator/nis';

isFormattedNis('120.64476.89-1'); // true
isFormattedNis('12064476891'); // false
```
