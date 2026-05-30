import { defineConfig } from 'tsup';

export default defineConfig({
  clean: true,
  dts: true,
  entry: [
    'src/index.ts',
    'src/cpf.ts',
    'src/cnpj.ts',
    'src/cns.ts',
    'src/nis.ts',
    'src/titulo-eleitor.ts',
  ],
  format: ['esm', 'cjs'],
  minify: false,
  sourcemap: true,
  splitting: false,
  target: 'node18',
  treeshake: true,
});
