// Memastikan file yang harus sama di keenam tema tidak berubah sendiri-sendiri.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { root, themes } from './themes.ts';

const read = (theme, file) => readFileSync(join(theme.frontend, file), 'utf8');
const [first, ...others] = themes;

// File yang memang berbeda di tiap tema. File lain di src/ dan konfigurasi harus sama persis.
const themed = new Set([
  'src/portfolio.json',
  'src/portfolio.ts',
  'src/components/PortfolioPage.astro',
  'src/components/layout/TopBar.astro',
  'src/components/sections/ExperienceSection.astro',
  'src/components/sections/ProjectSection.astro',
  'src/styles/about.css',
  'src/styles/base.css',
  'src/styles/contact.css',
  'src/styles/experience.css',
  'src/styles/font.css',
  'src/styles/home.css',
  'src/styles/motion.css',
  'src/styles/projects.css',
  'src/styles/skills.css',
  'src/styles/theme.css',
  'src/styles/topbar.css',
]);

const sourceFiles = ({ frontend }) =>
  readdirSync(join(frontend, 'src'), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      join(entry.parentPath, entry.name)
        .slice(frontend.length + 1)
        .replaceAll('\\', '/'),
    )
    .sort();

test('folder tema sesuai daftar galeri dan skrip build', () => {
  const folders = readdirSync(root)
    .filter((name) => name.startsWith('Portfolio '))
    .sort();
  assert.deepEqual(
    folders,
    themes.map(({ folder }) => folder),
  );
  const script = readFileSync(join(root, '.github/pages/build.py'), 'utf8');
  for (const { slug, folder } of themes)
    assert.ok(script.includes(`("${slug}", "${folder}")`), `${folder} di build.py`);
});

for (const theme of others) {
  test(`${theme.folder}: file bersama sama dengan ${first.folder}`, () => {
    assert.deepEqual(sourceFiles(theme), sourceFiles(first), 'daftar file src/ berbeda');
    const shared = [...sourceFiles(first), 'astro.config.ts', 'tsconfig.json'].filter((file) => !themed.has(file));
    const different = shared.filter((file) => read(theme, file) !== read(first, file));
    assert.deepEqual(different, [], 'Salin perubahan ke keenam tema');
  });

  test(`${theme.folder}: versi dependensi sama dengan ${first.folder}`, () => {
    const manifest = (item) => ({ ...JSON.parse(read(item, 'package.json')), name: undefined });
    assert.deepEqual(manifest(theme), manifest(first));
  });
}

for (const { folder } of themes) {
  test(`${folder}: manual tersedia dalam Word dan PDF`, () => {
    const name = `Manual Book - ${folder.replace(' - ', ' ')}`;
    for (const type of ['docx', 'pdf'])
      assert.ok(existsSync(join(root, folder, 'Documentation', `${name}.${type}`)), type);
  });
}

test('tautan antardokumen mengarah ke file yang ada', () => {
  const documents = ['README.md', 'AGENTS.md', 'CLAUDE.md', 'CHANGELOG.md', 'SECURITY.md'].concat(
    readdirSync(join(root, 'Documentation'))
      .filter((name) => name.endsWith('.md'))
      .map((name) => `Documentation/${name}`),
    themes.map(({ folder }) => `${folder}/AGENTS.md`),
  );
  const missing = documents.flatMap((file) =>
    [...readFileSync(join(root, file), 'utf8').matchAll(/\]\((?!https?:|mailto:|#)([^)#]+)/g)]
      .map(([, target]) => decodeURI(target))
      .filter((target) => !existsSync(join(root, file, '..', target)))
      .map((target) => `${file} -> ${target}`),
  );
  assert.deepEqual(missing, []);
});
