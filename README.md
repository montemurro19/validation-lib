# brazilian-docs-validator

`brazilian-docs-validator` é uma biblioteca para validar, interpretar e formatar
documentos e identificadores brasileiros. A base foi montada para crescer por
módulos, mantendo uma API previsível, tipada e segura para publicação no npm.

Os primeiros módulos disponíveis são CPF, CNPJ, Título de Eleitor,
PIS/PASEP/NIT/NIS e Cartão SUS.

## Instalação

```sh
npm install brazilian-docs-validator
```

## Visão Geral

A biblioteca expõe funções pequenas e combináveis para três fluxos principais:

- Validação simples, quando você só precisa de `true` ou `false`.
- Validação detalhada, quando precisa de códigos de erro estáveis.
- Formatação e normalização, quando precisa preparar valores para tela, API ou banco.

```ts
import { formatCpf, isValidCpf, validateCpf } from 'brazilian-docs-validator';

isValidCpf('529.982.247-25'); // true
formatCpf('52998224725'); // '529.982.247-25'

const result = validateCpf('529.982.247-24');

if (!result.valid) {
  result.issues[0]?.code; // 'CPF_INVALID_CHECKSUM'
}
```

## Módulos

- Módulo 1: [CPF](./documentation/cpf.md): validação, normalização, parsing e
  formatação de CPF.
- Módulo 2: [CNPJ](./documentation/cnpj.md): validação, normalização, parsing e
  formatação de CNPJ numérico e alfanumérico.
- Módulo 3: [Título de Eleitor](./documentation/titulo-eleitor.md): validação,
  normalização, parsing e formatação de inscrição eleitoral.
- Módulo 4: [PIS/PASEP/NIT/NIS](./documentation/pis-pasep-nit-nis.md):
  validação, normalização, parsing e formatação do identificador social.
- Módulo 5: [Cartão SUS / CNS](./documentation/cartao-sus-cns.md): validação,
  normalização, parsing e formatação do Cartão Nacional de Saúde.

## Entrypoints

```ts
import { isValidCpf } from 'brazilian-docs-validator';
import { isValidCpf } from 'brazilian-docs-validator/cpf';
import { isValidCnpj } from 'brazilian-docs-validator/cnpj';
import { isValidTituloEleitor } from 'brazilian-docs-validator/titulo-eleitor';
import { isValidNis } from 'brazilian-docs-validator/nis';
import { isValidPis as isValidPisFromAlias } from 'brazilian-docs-validator/pis';
import { isValidCns } from 'brazilian-docs-validator/cns';
import { isValidCartaoSus } from 'brazilian-docs-validator/cartao-sus';
```

O pacote publica ESM, CommonJS e declarações TypeScript.

## Desenvolvimento

```sh
npm install
npm run check
npm run pack:check
```

`npm run check` executa lint, typecheck, testes, build e validação do pacote.
