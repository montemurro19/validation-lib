# Módulo Título de Eleitor

O módulo Título de Eleitor valida, interpreta, normaliza e formata inscrições
eleitorais brasileiras.

Ele valida apenas estrutura, código da UF eleitoral e dígitos verificadores. Ele
não consulta a base oficial do TSE e não informa situação eleitoral.

Referências:

- TSE, Resolução nº 21.538/2003: https://www.tse.jus.br/legislacao/compilada/res/2003/resolucao-no-21-538-de-14-de-outubro-de-2003
- TSE, informações sobre o título: https://www.tse.jus.br/comunicacao/noticias/2024/Marco/titulo-de-eleitor-confira-as-informacoes-que-constam-desse-importante-documento
- TSE, FAQ do e-Título: https://www.tse.jus.br/servicos-eleitorais/servicos/aplicativo-e-titulo/perguntas-frequentes-faq

Você pode importar pelo pacote principal ou pelo entrypoint específico:

```ts
import { isValidTituloEleitor } from 'brazilian-docs-validator';
import { isValidTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';
```

## Estrutura

O número tem 12 dígitos:

- 8 primeiros dígitos: sequência da inscrição.
- 2 dígitos seguintes: código da UF eleitoral, de `01` a `28`.
- 2 últimos dígitos: dígitos verificadores.

O código `28` representa eleitorado no exterior, identificado como `ZZ`.

## Dígitos Verificadores

O cálculo usa módulo 11:

- Primeiro DV: calculado sobre os 8 primeiros dígitos, com pesos `2,3,4,5,6,7,8,9`.
- Segundo DV: calculado sobre o código da UF e o primeiro DV, com pesos `7,8,9`.
- Quando o resto é `10`, o dígito verificador usado é `0`.

## API

- `normalizeTituloEleitor(value)`
- `isValidTituloEleitor(value, options?)`
- `validateTituloEleitor(value, options?)`
- `parseTituloEleitor(value, options?)`
- `assertValidTituloEleitor(value, options?)`
- `formatTituloEleitor(value, options?)`
- `formatTituloEleitorPartial(value)`
- `isFormattedTituloEleitor(value)`
- `getTituloEleitorState(stateCode)`
- `TituloEleitorValidationError`

## Normalização

`normalizeTituloEleitor` retorna apenas os dígitos numéricos do valor recebido.

```ts
import { normalizeTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';

normalizeTituloEleitor('0798 1719 0302'); // '079817190302'
normalizeTituloEleitor('titulo: 0798 1719 0302'); // '079817190302'
normalizeTituloEleitor(null); // ''
```

## Validação Booleana

`isValidTituloEleitor` retorna apenas `true` ou `false`.

```ts
import { isValidTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';

isValidTituloEleitor('0798 1719 0302'); // true
isValidTituloEleitor('0798 1719 0303'); // false
```

Por padrão, caracteres não numéricos são removidos antes da validação.

```ts
isValidTituloEleitor('titulo: 0798 1719 0302'); // true
```

Para aceitar somente `000000000000` ou `0000 0000 0000`, use `strict`.

```ts
isValidTituloEleitor('titulo: 0798 1719 0302', { strict: true }); // false
isValidTituloEleitor('0798 1719 0302', { strict: true }); // true
```

## Validação Detalhada

`validateTituloEleitor` retorna um resultado estruturado, incluindo UF eleitoral.

```ts
import { validateTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';

validateTituloEleitor('0798 1719 0302');
// {
//   valid: true,
//   value: '079817190302',
//   formatted: '0798 1719 0302',
//   stateCode: '03',
//   state: 'RJ',
//   issues: []
// }
```

Resultado inválido:

```ts
validateTituloEleitor('0798 1719 0303');
// {
//   valid: false,
//   value: null,
//   formatted: null,
//   stateCode: null,
//   state: null,
//   issues: [
//     {
//       code: 'TITULO_ELEITOR_INVALID_CHECKSUM',
//       message: 'Titulo de eleitor check digits are invalid.'
//     }
//   ]
// }
```

## Códigos de Erro

- `TITULO_ELEITOR_EMPTY`: valor vazio, `null` ou `undefined`.
- `TITULO_ELEITOR_INVALID_FORMAT`: formato inválido quando `strict: true`.
- `TITULO_ELEITOR_INVALID_LENGTH`: valor não contém exatamente 12 dígitos.
- `TITULO_ELEITOR_INVALID_STATE_CODE`: código da UF eleitoral fora de `01` a
  `28`.
- `TITULO_ELEITOR_REPEATED_DIGITS`: valor com o mesmo dígito repetido 12 vezes.
- `TITULO_ELEITOR_INVALID_CHECKSUM`: dígitos verificadores inválidos.

## Parsing

`parseTituloEleitor` retorna o valor normalizado, o valor formatado e a UF
eleitoral. Se o valor for inválido, lança `TituloEleitorValidationError`.

```ts
import { parseTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';

parseTituloEleitor('079817190302');
// {
//   value: '079817190302',
//   formatted: '0798 1719 0302',
//   stateCode: '03',
//   state: 'RJ'
// }
```

```ts
import {
  TituloEleitorValidationError,
  parseTituloEleitor,
} from 'brazilian-docs-validator/titulo-eleitor';

try {
  parseTituloEleitor('0798 1719 0303');
} catch (error) {
  if (error instanceof TituloEleitorValidationError) {
    error.issues[0]?.code; // 'TITULO_ELEITOR_INVALID_CHECKSUM'
  }
}
```

`assertValidTituloEleitor` usa a mesma validação de `parseTituloEleitor`, mas
não retorna valor.

```ts
import { assertValidTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';

assertValidTituloEleitor('0798 1719 0302'); // não lança erro
```

## Formatação

`formatTituloEleitor` formata um valor com exatamente 12 dígitos.

```ts
import { formatTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';

formatTituloEleitor('079817190302'); // '0798 1719 0302'
```

Por padrão, `formatTituloEleitor` valida apenas tamanho e código da UF
eleitoral. Para validar os dígitos verificadores antes de formatar, use
`validate: true`.

```ts
formatTituloEleitor('079817190303'); // '0798 1719 0303'
formatTituloEleitor('079817190303', { validate: true }); // lança TituloEleitorValidationError
```

## Máscara Parcial

`formatTituloEleitorPartial` formata entradas incompletas, útil para máscaras de
input. Valores com mais de 12 dígitos são cortados.

```ts
import { formatTituloEleitorPartial } from 'brazilian-docs-validator/titulo-eleitor';

formatTituloEleitorPartial('1'); // '1'
formatTituloEleitorPartial('12345'); // '1234 5'
formatTituloEleitorPartial('123456789'); // '1234 5678 9'
formatTituloEleitorPartial('1234567890123'); // '1234 5678 9012'
```

## Checagem de Formato

`isFormattedTituloEleitor` verifica apenas se o valor está no formato
`0000 0000 0000`. Ela não valida os dígitos verificadores.

```ts
import { isFormattedTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';

isFormattedTituloEleitor('0798 1719 0302'); // true
isFormattedTituloEleitor('079817190302'); // false
```

## UF Eleitoral

`getTituloEleitorState` retorna a sigla da UF eleitoral para um código válido.

```ts
import { getTituloEleitorState } from 'brazilian-docs-validator/titulo-eleitor';

getTituloEleitorState('01'); // 'SP'
getTituloEleitorState('28'); // 'ZZ'
getTituloEleitorState('00'); // null
```
