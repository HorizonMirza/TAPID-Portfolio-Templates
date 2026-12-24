import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import ts from 'typescript-eslint';

export default ts.config(
  { ignores: ['**/node_modules/', '**/dist/', '**/.astro/', '_site/', 'Tests/.output/'] },
  js.configs.recommended,
  ts.configs.recommended,
  astro.configs.recommended,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    // Penyimpanan browser boleh diblokir. Halaman tetap berjalan tanpa preferensi yang tersimpan.
    rules: { 'no-empty': ['error', { allowEmptyCatch: true }] },
  },
);
