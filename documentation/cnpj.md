# Módulo CNPJ

O módulo CNPJ valida, interpreta, normaliza e formata CNPJs brasileiros nos dois
modelos:

- Modelo numérico antigo: `00.000.000/0000-00`.
- Modelo alfanumérico novo: `AA.AAA.AAA/AAAA-00`, com letras permitidas nas 12
  primeiras posições e dígitos numéricos nas 2 últimas.

O cálculo dos dígitos verificadores usa módulo 11. Para o modelo alfanumérico,
cada caractere das 12 primeiras posições é convertido pelo valor ASCII menos
48, mantendo os pesos tradicionais do CNPJ.

Referências oficiais:

- Receita Federal: https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/documentos-tecnicos/cnpj
- Receita Federal, comunicado sobre CNPJ alfanumérico: https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2024/outubro/receita-federal-adota-formato-alfanumerico-para-o-cnpj

Você pode importar pelo pacote principal ou pelo entrypoint específico:

```ts
import { isValidCnpj } from 'brazilian-docs-validator';
import { isValidCnpj } from 'brazilian-docs-validator/cnpj';
```

## API

- `normalizeCnpj(value)`
- `isValidCnpj(value, options?)`
- `validateCnpj(value, options?)`
- `parseCnpj(value, options?)`
- `assertValidCnpj(value, options?)`
- `formatCnpj(value, options?)`
- `formatCnpjPartial(value)`
- `isFormattedCnpj(value)`
- `CnpjValidationError`

## Normalização

`normalizeCnpj` remove pontuação, converte letras para maiúsculas e mantém
apenas caracteres alfanuméricos.

```ts
import { normalizeCnpj } from 'brazilian-docs-validator/cnpj';

normalizeCnpj('04.252.011/0001-10'); // '04252011000110'
normalizeCnpj('12.abc.345/01de-35'); // '12ABC34501DE35'
normalizeCnpj(null); // ''
```

## Validação Booleana

`isValidCnpj` retorna apenas `true` ou `false`.

```ts
import { isValidCnpj } from 'brazilian-docs-validator/cnpj';

isValidCnpj('04.252.011/0001-10'); // true
isValidCnpj('12.ABC.345/01DE-35'); // true
isValidCnpj('04.252.011/0001-11'); // false
```

Por padrão, letras minúsculas são aceitas e normalizadas.

```ts
isValidCnpj('12.abc.345/01de-35'); // true
```

Para aceitar somente o formato oficial, use `strict`.

```ts
isValidCnpj('12.abc.345/01de-35', { strict: true }); // false
isValidCnpj('12.ABC.345/01DE-35', { strict: true }); // true
```

## Validação Detalhada

`validateCnpj` retorna um resultado estruturado, incluindo o modelo detectado.

```ts
import { validateCnpj } from 'brazilian-docs-validator/cnpj';

validateCnpj('12.ABC.345/01DE-35');
// {
//   valid: true,
//   value: '12ABC34501DE35',
//   formatted: '12.ABC.345/01DE-35',
//   model: 'alphanumeric',
//   issues: []
// }
```

Resultado numérico:

```ts
validateCnpj('04.252.011/0001-10');
// {
//   valid: true,
//   value: '04252011000110',
//   formatted: '04.252.011/0001-10',
//   model: 'numeric',
//   issues: []
// }
```

Resultado inválido:

```ts
validateCnpj('12.ABC.345/01DE-AA');
// {
//   valid: false,
//   value: null,
//   formatted: null,
//   model: null,
//   issues: [
//     {
//       code: 'CNPJ_INVALID_CHARACTERS',
//       message: 'CNPJ must contain 12 alphanumeric characters followed by 2 numeric check digits.'
//     }
//   ]
// }
```

## Códigos de Erro

- `CNPJ_EMPTY`: valor vazio, `null` ou `undefined`.
- `CNPJ_INVALID_FORMAT`: formato inválido quando `strict: true`.
- `CNPJ_INVALID_LENGTH`: valor não contém exatamente 14 caracteres.
- `CNPJ_INVALID_CHARACTERS`: as 12 primeiras posições não são alfanuméricas ou
  os 2 dígitos verificadores não são numéricos.
- `CNPJ_REPEATED_DIGITS`: CNPJ numérico com o mesmo dígito repetido 14 vezes.
- `CNPJ_INVALID_CHECKSUM`: dígitos verificadores inválidos.

## Parsing

`parseCnpj` retorna o valor normalizado, o valor formatado e o modelo detectado.
Se o valor for inválido, lança `CnpjValidationError`.

```ts
import { parseCnpj } from 'brazilian-docs-validator/cnpj';

parseCnpj('12ABC34501DE35');
// {
//   value: '12ABC34501DE35',
//   formatted: '12.ABC.345/01DE-35',
//   model: 'alphanumeric'
// }
```

```ts
import { CnpjValidationError, parseCnpj } from 'brazilian-docs-validator/cnpj';

try {
  parseCnpj('04.252.011/0001-11');
} catch (error) {
  if (error instanceof CnpjValidationError) {
    error.issues[0]?.code; // 'CNPJ_INVALID_CHECKSUM'
  }
}
```

`assertValidCnpj` usa a mesma validação de `parseCnpj`, mas não retorna valor.

```ts
import { assertValidCnpj } from 'brazilian-docs-validator/cnpj';

assertValidCnpj('12.ABC.345/01DE-35'); // não lança erro
```

## Formatação

`formatCnpj` formata um valor com exatamente 14 caracteres válidos.

```ts
import { formatCnpj } from 'brazilian-docs-validator/cnpj';

formatCnpj('04252011000110'); // '04.252.011/0001-10'
formatCnpj('12abc34501de35'); // '12.ABC.345/01DE-35'
```

Por padrão, `formatCnpj` valida apenas tamanho e posições de caracteres. Para
validar os dígitos verificadores antes de formatar, use `validate: true`.

```ts
formatCnpj('12ABC34501DE00'); // '12.ABC.345/01DE-00'
formatCnpj('12ABC34501DE00', { validate: true }); // lança CnpjValidationError
```

## Máscara Parcial

`formatCnpjPartial` formata entradas incompletas, útil para máscaras de input.
Valores com mais de 14 caracteres são cortados.

```ts
import { formatCnpjPartial } from 'brazilian-docs-validator/cnpj';

formatCnpjPartial('1'); // '1'
formatCnpjPartial('123'); // '12.3'
formatCnpjPartial('123456'); // '12.345.6'
formatCnpjPartial('123456789'); // '12.345.678/9'
formatCnpjPartial('12abc34501de3'); // '12.ABC.345/01DE-3'
```

## Checagem de Formato

`isFormattedCnpj` verifica apenas se o valor está no formato
`00.000.000/0000-00`, com letras maiúsculas permitidas nas 12 primeiras
posições. Ela não valida os dígitos verificadores.

```ts
import { isFormattedCnpj } from 'brazilian-docs-validator/cnpj';

isFormattedCnpj('04.252.011/0001-10'); // true
isFormattedCnpj('12.ABC.345/01DE-35'); // true
isFormattedCnpj('12.abc.345/01de-35'); // false
```
