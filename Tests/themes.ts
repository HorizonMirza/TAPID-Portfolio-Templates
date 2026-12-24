import { join, resolve } from 'node:path';
import { portfolios } from '../.github/pages/src/portfolios.ts';

export const root = resolve(import.meta.dirname, '..');
export const output = join(root, 'Tests', '.output');
export const gallery = join(output, 'gallery');

/** Keenam tema, diurutkan sesuai nomor folder. Slug berasal dari daftar galeri. */
export const themes = portfolios.map(({ slug, theme, name }, index) => {
  const number = index + 1;
  const folder = `Portfolio ${number} - ${theme}`;
  return { number, slug, name, folder, frontend: join(root, folder, 'Frontend') };
});

/**
 * `full` memakai konten contoh lengkap. `plain` menghapus foto dan gambar proyek
 * untuk meniru klien yang belum mengirim gambar.
 */
export const variants = themes.flatMap((theme) => [
  { ...theme, kind: 'full' as const, id: `${theme.number}-full`, directory: join(theme.frontend, 'dist') },
  { ...theme, kind: 'plain' as const, id: `${theme.number}-plain`, directory: join(output, `${theme.number}-plain`) },
]);
