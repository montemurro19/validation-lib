# Módulo CPF

O módulo CPF valida, interpreta, normaliza e formata CPFs brasileiros.

Você pode importar pelo pacote principal ou pelo entrypoint específico:

```ts
import { isValidCpf } from 'brazilian-docs-validator';
import { isValidCpf } from 'brazilian-docs-validator/cpf';
```

## API

- `normalizeCpf(value)`
- `isValidCpf(value, options?)`
- `validateCpf(value, options?)`
- `parseCpf(value, options?)`
- `assertValidCpf(value, options?)`
- `formatCpf(value, options?)`
- `formatCpfPartial(value)`
- `isFormattedCpf(value)`
- `CpfValidationError`

## Normalização

`normalizeCpf` retorna apenas os dígitos numéricos do valor recebido.

```ts
import { normalizeCpf } from 'brazilian-docs-validator/cpf';

normalizeCpf('cpf: 529.982.247-25'); // '52998224725'
normalizeCpf(null); // ''
```

## Validação Booleana

`isValidCpf` retorna apenas `true` ou `false`. Use quando o fluxo não precisa
explicar o motivo da falha.

```ts
import { isValidCpf } from 'brazilian-docs-validator/cpf';

isValidCpf('529.982.247-25'); // true
isValidCpf('529.982.247-24'); // false
```

Por padrão, caracteres não numéricos são removidos antes da validação.

```ts
isValidCpf('cpf: 529.982.247-25'); // true
```

Para aceitar somente `00000000000` ou `000.000.000-00`, use `strict`.

```ts
isValidCpf('cpf: 529.982.247-25', { strict: true }); // false
```

## Validação Detalhada

`validateCpf` retorna um resultado estruturado. Use quando a aplicação precisa
exibir mensagens, mapear erros ou tomar decisões com base no tipo de falha.

```ts
import { validateCpf } from 'brazilian-docs-validator/cpf';

const result = validateCpf('529.982.247-24');

if (!result.valid) {
  result.issues[0]?.code; // 'CPF_INVALID_CHECKSUM'
}
```

Resultado válido:

```ts
validateCpf('529.982.247-25');
// {
//   valid: true,
//   value: '52998224725',
//   formatted: '529.982.247-25',
//   issues: []
// }
```

Resultado inválido:

```ts
validateCpf('111.111.111-11');
// {
//   valid: false,
//   value: null,
//   formatted: null,
//   issues: [
//     {
//       code: 'CPF_REPEATED_DIGITS',
//       message: 'CPF cannot contain the same digit repeated 11 times.'
//     }
//   ]
// }
```

## Códigos de Erro

- `CPF_EMPTY`: valor vazio, `null` ou `undefined`.
- `CPF_INVALID_FORMAT`: formato inválido quando `strict: true`.
- `CPF_INVALID_LENGTH`: valor não contém exatamente 11 dígitos.
- `CPF_REPEATED_DIGITS`: CPF com o mesmo dígito repetido 11 vezes.
- `CPF_INVALID_CHECKSUM`: dígitos verificadores inválidos.

## Parsing

`parseCpf` retorna o CPF normalizado e formatado. Se o valor for inválido,
lança `CpfValidationError`.

```ts
import { parseCpf } from 'brazilian-docs-validator/cpf';

parseCpf('52998224725');
// { value: '52998224725', formatted: '529.982.247-25' }
```

```ts
import { CpfValidationError, parseCpf } from 'brazilian-docs-validator/cpf';

try {
  parseCpf('529.982.247-24');
} catch (error) {
  if (error instanceof CpfValidationError) {
    error.issues[0]?.code; // 'CPF_INVALID_CHECKSUM'
  }
}
```

`assertValidCpf` usa a mesma validação de `parseCpf`, mas não retorna valor.

```ts
import { assertValidCpf } from 'brazilian-docs-validator/cpf';

assertValidCpf('529.982.247-25'); // não lança erro
```

## Formatação

`formatCpf` formata um valor com exatamente 11 dígitos.

```ts
import { formatCpf } from 'brazilian-docs-validator/cpf';

formatCpf('52998224725'); // '529.982.247-25'
formatCpf('12345678901'); // '123.456.789-01'
```

Por padrão, `formatCpf` valida apenas o tamanho. Para validar os dígitos
verificadores antes de formatar, use `validate: true`.

```ts
formatCpf('12345678901', { validate: true }); // lança CpfValidationError
```

## Máscara Parcial

`formatCpfPartial` formata entradas incompletas, útil para máscaras de input.
Valores com mais de 11 dígitos são cortados.

```ts
import { formatCpfPartial } from 'brazilian-docs-validator/cpf';

formatCpfPartial('1'); // '1'
formatCpfPartial('1234'); // '123.4'
formatCpfPartial('1234567'); // '123.456.7'
formatCpfPartial('1234567890'); // '123.456.789-0'
formatCpfPartial('123456789012'); // '123.456.789-01'
```

## Checagem de Formato

`isFormattedCpf` verifica apenas se o valor está no formato `000.000.000-00`.
Ela não valida os dígitos verificadores.

```ts
import { isFormattedCpf } from 'brazilian-docs-validator/cpf';

isFormattedCpf('529.982.247-25'); // true
isFormattedCpf('52998224725'); // false
```
