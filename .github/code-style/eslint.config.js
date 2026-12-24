import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import ts from 'typescript-eslint';

export default ts.config(
  { ignores: ['**/node_modules/', '**/dist/', '**/.astro/', '_site/'] },
  js.configs.recommended,
  ts.configs.recommended,
  astro.configs.recommended,
  // Paket ada di folder ini, jadi parser TypeScript untuk file Astro ditunjuk langsung.
  { files: ['**/*.astro'], languageOptions: { parserOptions: { parser: ts.parser } } },
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    // Penyimpanan browser boleh diblokir. Halaman tetap berjalan tanpa preferensi yang tersimpan.
    rules: { 'no-empty': ['error', { allowEmptyCatch: true }] },
  },
);
