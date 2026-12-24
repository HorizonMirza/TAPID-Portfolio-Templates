// Membuat semua hasil build yang diuji: enam tema, enam varian tanpa gambar, dan galeri.
import { execFile } from 'node:child_process';
import { cp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { gallery, output, root, themes } from './themes.ts';

const run = promisify(execFile);
const site = 'https://horizonmirza.github.io/TAPID-Portfolio-Templates';
const python = process.platform === 'win32' ? 'python' : 'python3';

async function astroBuild(directory, outDir, slug) {
  const env = { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', TAPID_SITE_URL: `${site}/${slug}/` };
  await run(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', outDir], {
    cwd: directory,
    env,
  });
  console.log(`Built ${slug} in ${outDir.replace(root, '.')}`);
}

async function buildPlain({ number, slug, frontend }) {
  const work = join(output, 'work', String(number));
  await mkdir(work, { recursive: true });
  for (const entry of ['src', 'public', 'astro.config.ts', 'package.json', 'tsconfig.json']) {
    await cp(join(frontend, entry), join(work, entry), { recursive: true });
  }
  await symlink(join(frontend, 'node_modules'), join(work, 'node_modules'), 'junction');

  const file = join(work, 'src/portfolio.json');
  const data = JSON.parse(await readFile(file, 'utf8'));
  delete data.profile.portrait;
  data.projects.forEach((project, index) => {
    // Tema Visual Design tetap punya satu gambar agar campuran proyek dengan dan tanpa gambar ikut diuji.
    if (number !== 4 || index > 0) delete project.image;
    project.href = 'https://example.com/';
  });
  await writeFile(file, JSON.stringify(data));
  await astroBuild(work, join(output, `${number}-plain`), slug);
}

const jobs = themes.flatMap((theme) => [
  () => astroBuild(theme.frontend, join(theme.frontend, 'dist'), theme.slug),
  () => buildPlain(theme),
]);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await Promise.all(
  Array.from({ length: Math.max(2, availableParallelism()) }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job();
  }),
);
await rm(join(output, 'work'), { recursive: true });

const { stdout } = await run(python, ['.github/pages/build.py', '--prebuilt', gallery], { cwd: root });
console.log(stdout.trim().split('\n').at(-1));
