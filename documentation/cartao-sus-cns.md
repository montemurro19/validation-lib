# Módulo Cartão SUS / CNS

O módulo Cartão SUS / CNS valida, interpreta, normaliza e formata números do
Cartão Nacional de Saúde.

A API canônica usa o nome `CNS`. As funções `CartaoSus` são aliases da mesma
implementação.

O módulo valida apenas estrutura e dígito verificador. Ele não consulta CADSUS,
DataSUS, RNDS, Conecte SUS ou qualquer base oficial para confirmar existência,
situação cadastral ou vínculo com uma pessoa.

Referências:

- DataSUS, Cartão Nacional de Saúde: https://datasus.saude.gov.br/cartao-nacional-de-saude/
- ANS, algoritmos do SIB-XML, seção CNS: https://www.gov.br/ans/pt-br/arquivos/assuntos/espaco-da-operadora-de-plano-de-saude/aplicativos-ans/sib/sib-algoritmos-xml10-17012019.pdf
- BR Core FHIR, CNS como identificador de 15 dígitos: https://hl7.org.br/fhir/core/StructureDefinition-br-core-practitioner.html

Você pode importar pelo pacote principal, pelo entrypoint canônico ou pelo alias:

```ts
import { isValidCns, isValidCartaoSus } from 'brazilian-docs-validator';
import { isValidCns, isValidCartaoSus } from 'brazilian-docs-validator/cns';
import { isValidCartaoSus } from 'brazilian-docs-validator/cartao-sus';
```

## Estrutura

O CNS tem 15 dígitos.

Modelos aceitos:

- Definitivo: começa com `1` ou `2`.
- Provisório: começa com `7`, `8` ou `9`.

O formato usado pela lib é `000 0000 0000 0000`.

## Dígito Verificador

O CNS possui regras diferentes conforme o primeiro dígito.

Para CNS definitivo:

- Use os 11 primeiros dígitos como base.
- Multiplique pelos pesos `15,14,13,12,11,10,9,8,7,6,5`.
- Calcule `11 - (soma % 11)`.
- Quando o resultado for `11`, o DV é `0`.
- Quando o resultado for `10`, some `2` à soma e use o sufixo `001` antes do DV.
- Nos demais casos, use o sufixo `000` antes do DV.

Para CNS provisório:

- Multiplique os 15 dígitos pelos pesos `15,14,13,12,11,10,9,8,7,6,5,4,3,2,1`.
- Some os produtos.
- O CNS é válido quando a soma é divisível por `11`.

## API Canônica

- `normalizeCns(value)`
- `isValidCns(value, options?)`
- `validateCns(value, options?)`
- `parseCns(value, options?)`
- `assertValidCns(value, options?)`
- `formatCns(value, options?)`
- `formatCnsPartial(value)`
- `isFormattedCns(value)`
- `getCnsModel(value)`
- `CnsValidationError`

## Aliases Cartão SUS

- `normalizeCartaoSus`
- `isValidCartaoSus`
- `validateCartaoSus`
- `parseCartaoSus`
- `assertValidCartaoSus`
- `formatCartaoSus`
- `formatCartaoSusPartial`
- `isFormattedCartaoSus`
- `getCartaoSusModel`
- `CartaoSusValidationError`

## Normalização

`normalizeCns` retorna apenas os dígitos numéricos do valor recebido.

```ts
import { normalizeCns } from 'brazilian-docs-validator/cns';

normalizeCns('120 6447 6891 0004'); // '120644768910004'
normalizeCns('cns: 120 6447 6891 0004'); // '120644768910004'
normalizeCns(null); // ''
```

## Validação Booleana

`isValidCns` retorna apenas `true` ou `false`.

```ts
import { isValidCns, isValidCartaoSus } from 'brazilian-docs-validator/cns';

isValidCns('120 6447 6891 0004'); // true
isValidCartaoSus('700 0000 0000 0005'); // true
isValidCns('120 6447 6891 0005'); // false
```

Por padrão, caracteres não numéricos são removidos antes da validação.

```ts
isValidCns('cns: 120 6447 6891 0004'); // true
```

Para aceitar somente `000000000000000` ou `000 0000 0000 0000`, use `strict`.

```ts
isValidCns('cns: 120 6447 6891 0004', { strict: true }); // false
isValidCns('120 6447 6891 0004', { strict: true }); // true
```

## Validação Detalhada

`validateCns` retorna um resultado estruturado, incluindo o modelo detectado.

```ts
import { validateCns } from 'brazilian-docs-validator/cns';

validateCns('120 6447 6891 0004');
// {
//   valid: true,
//   value: '120644768910004',
//   formatted: '120 6447 6891 0004',
//   model: 'definitive',
//   issues: []
// }
```

Resultado provisório:

```ts
validateCns('700 0000 0000 0005');
// {
//   valid: true,
//   value: '700000000000005',
//   formatted: '700 0000 0000 0005',
//   model: 'provisional',
//   issues: []
// }
```

Resultado inválido:

```ts
validateCns('120 6447 6891 0005');
// {
//   valid: false,
//   value: null,
//   formatted: null,
//   model: null,
//   issues: [
//     {
//       code: 'CNS_INVALID_CHECKSUM',
//       message: 'CNS check digit is invalid.'
//     }
//   ]
// }
```

## Códigos de Erro

- `CNS_EMPTY`: valor vazio, `null` ou `undefined`.
- `CNS_INVALID_FORMAT`: formato inválido quando `strict: true`.
- `CNS_INVALID_LENGTH`: valor não contém exatamente 15 dígitos.
- `CNS_INVALID_START_DIGIT`: valor não começa com `1`, `2`, `7`, `8` ou `9`.
- `CNS_REPEATED_DIGITS`: valor com o mesmo dígito repetido 15 vezes.
- `CNS_INVALID_CHECKSUM`: dígito verificador inválido.

## Parsing

`parseCns` retorna o valor normalizado, o valor formatado e o modelo detectado.
Se o valor for inválido, lança `CnsValidationError`.

```ts
import { parseCns } from 'brazilian-docs-validator/cns';

parseCns('120644768910004');
// {
//   value: '120644768910004',
//   formatted: '120 6447 6891 0004',
//   model: 'definitive'
// }
```

```ts
import { CnsValidationError, parseCns } from 'brazilian-docs-validator/cns';

try {
  parseCns('120644768910005');
} catch (error) {
  if (error instanceof CnsValidationError) {
    error.issues[0]?.code; // 'CNS_INVALID_CHECKSUM'
  }
}
```

## Formatação

`formatCns` formata um valor com exatamente 15 dígitos e primeiro dígito aceito.

```ts
import { formatCns, formatCartaoSus } from 'brazilian-docs-validator/cns';

formatCns('120644768910004'); // '120 6447 6891 0004'
formatCartaoSus('700000000000005'); // '700 0000 0000 0005'
```

Por padrão, `formatCns` valida apenas tamanho e primeiro dígito. Para validar o
algoritmo antes de formatar, use `validate: true`.

```ts
formatCns('120644768910005'); // '120 6447 6891 0005'
formatCns('120644768910005', { validate: true }); // lança CnsValidationError
```

## Máscara Parcial

`formatCnsPartial` formata entradas incompletas, útil para máscaras de input.
Valores com mais de 15 dígitos são cortados.

```ts
import { formatCnsPartial } from 'brazilian-docs-validator/cns';

formatCnsPartial('1'); // '1'
formatCnsPartial('1234'); // '123 4'
formatCnsPartial('12345678'); // '123 4567 8'
formatCnsPartial('123456789012'); // '123 4567 8901 2'
```

## Checagem de Formato

`isFormattedCns` verifica apenas se o valor está no formato
`000 0000 0000 0000`. Ela não valida o dígito verificador.

```ts
import { isFormattedCns } from 'brazilian-docs-validator/cns';

isFormattedCns('120 6447 6891 0004'); // true
isFormattedCns('120644768910004'); // false
```

## Modelo

`getCnsModel` identifica o modelo pelo primeiro dígito.

```ts
import { getCnsModel } from 'brazilian-docs-validator/cns';

getCnsModel('120644768910004'); // 'definitive'
getCnsModel('700000000000005'); // 'provisional'
getCnsModel('300000000000006'); // null
```
